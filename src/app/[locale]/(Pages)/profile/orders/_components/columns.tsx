"use client";

import OrderStatus from "@/components/application/OrderStatus";
import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Routes } from "@/constants/enums";
import { Prisma } from "@/generated/prisma/client";
import { Link, useRouter } from "@/i18n/navigation";
import { actionCancelOrder } from "@/server/order/cancel";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export type OrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    products: {
      include: {
        product: true;
      };
    };
  };
}>;

export const GetColumns = (): ColumnDef<OrderWithDetails>[] => {
  const [isPending, startTransition] = useTransition();
  const [openModal, setOpenModal] = useState(false);
  const t = useTranslations();
  const router = useRouter();
  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        const result = await actionCancelOrder(id);
        if (result?.success) {
          toast.success(t(result.message));
          router.refresh();
          setOpenModal(false);
        } else {
          toast.error(t(result?.message || "shared.messages.error"));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };
  return [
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
        return new Date(row.original.createdAt).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });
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
      cell: ({ row }) => <span>EGP {row.original.totalPrice}</span>,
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
              onClick={() => setOpenModal(true)}
            >
              <Trash2 />
            </Button>
          )}
          <ConfirmModal
            variant="destructive"
            title={t("modals.delete.title")}
            description={t("modals.delete.description", {
              item: t("modals.delete.items.order"),
            })}
            isPending={isPending}
            open={openModal}
            setOpen={setOpenModal}
            onConfirm={() => handleDelete(row.original.id)}
          />
        </div>
      ),
    },
  ];
};
