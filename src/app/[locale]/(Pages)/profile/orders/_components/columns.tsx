"use client";

import OrderStatus from "@/components/application/OrderStatus";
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
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { _Translator } from "next-intl";

export type OrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    products: {
      include: {
        product: true;
      };
    };
  };
}>;

export const getColumns = (t: _Translator): ColumnDef<OrderWithDetails>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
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
  },
  {
    accessorKey: "id",
    header: t("columns.id"),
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
    header: t("columns.items"),
    cell: ({ row }) => {
      const products = row.original.products || [];
      return (
        <span>
          {products?.length} {t("cells.items")}
        </span>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      return new Date(row.original.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    },
  },
  {
    accessorKey: "status",
    header: t("columns.status"),
    cell: ({ row }) => <OrderStatus variant={row.original.status} />,
  },
  {
    accessorKey: "totalPrice",
    header: t("columns.price"),
    cell: ({ row }) => <span>EGP {row.original.totalPrice}</span>,
  },
  {
    accessorKey: "actions",
    header: t("columns.actions"),
    cell: ({ row }) => (
      <div className="flex gap-2">
        <Button asChild size={"icon-sm"} variant={"outline"}>
          <Link href={`${Routes.PROFILE_ORDERS}/${row.original.id}`}>
            <Eye />
          </Link>
        </Button>
        <Button size={"icon-sm"} variant={"destructive"}>
          <Trash2 />
        </Button>
      </div>
    ),
  },
];
