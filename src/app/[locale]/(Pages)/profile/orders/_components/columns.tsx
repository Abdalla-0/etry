"use client";

import OrderStatus from "@/components/application/Statuses/OrderStatus";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Routes } from "@/constants/enums";
import { Prisma } from "@/generated/prisma/client";
import { Link } from "@/i18n/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export type OrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    products: {
      include: {
        product: true;
      };
    };
  };
}>;

type Props = {
  onDelete: (row: OrderWithDetails) => void;
  enableSelection?: boolean;
};

export const GetColumns = ({
  onDelete,
  enableSelection,
}: Props): ColumnDef<OrderWithDetails>[] => {
  const t = useTranslations();
  const locale = useLocale();

  const selectionColumn: ColumnDef<OrderWithDetails> = {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  };

  return [
    ...(enableSelection ? [selectionColumn] : []),
    {
      accessorKey: "id",
      header: t("tables.orders.columns.id"),
      cell: ({ row }) => {
        const id = row.original.id;
        const shortId = id.slice(0, 8) + "...";

        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-muted-foreground text-sm cursor-pointer">
                {shortId}
              </span>
            </TooltipTrigger>
            <TooltipContent>{id}</TooltipContent>
          </Tooltip>
        );
      },
    },
    {
      accessorKey: "items",
      header: t("tables.orders.columns.items"),
      cell: ({ row }) => {
        const products = row.original.products || [];
        return (
          <span>
            {products?.length} {t("tables.orders.cells.items")}
          </span>
        );
      },
    },
    {
      accessorKey: "date",
      header: t("tables.orders.columns.date"),
      cell: ({ row }) => {
        return <span> {formatDate(row.original?.createdAt, locale)}</span>;
      },
    },
    {
      accessorKey: "status",
      header: t("tables.orders.columns.status"),
      cell: ({ row }) => <OrderStatus variant={row.original.status} />,
    },
    {
      accessorKey: "totalPrice",
      header: t("tables.orders.columns.price"),
      cell: ({ row }) => <span>{formatCurrency(row.original.totalPrice)}</span>,
    },
    {
      accessorKey: "actions",
      header: t("tables.orders.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.PROFILE_ORDERS}/${row.original.id}`}>
              <Eye />
            </Link>
          </Button>
          {(row.original.status === "PENDING" ||
            row.original.status === "PROCESSING") && (
            <Button
              size={"icon-sm"}
              variant={"destructive"}
              onClick={() => onDelete(row.original)}
            >
              <Trash2 />
            </Button>
          )}
        </div>
      ),
    },
  ];
};
