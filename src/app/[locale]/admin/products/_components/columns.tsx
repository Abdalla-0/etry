"use client";

import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Routes } from "@/constants/enums";
import { Link, useRouter } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TProduct } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { actionCancelOrder } from "@/server/order/cancel";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export const GetColumns = (): ColumnDef<TProduct>[] => {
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
      header: "ID",
      cell: ({ row }) => {
        return <span>{row.index + 1}</span>;
      },
    },
    {
      accessorKey: "title",
      header: t("tables.products.columns.title"),
      cell: ({ row }) => {
        const title = row.original?.translations[0]?.title;
        return <span>{title}</span>;
      },
    },
    {
      accessorKey: "price",
      header: t("tables.products.columns.price"),
      cell: ({ row }) => {
        const { basePrice } = getProductData(row.original);
        return <span>{formatCurrency(basePrice)}</span>;
      },
    },
    {
      accessorKey: "size",
      header: t("tables.products.columns.size"),
      cell: ({ row }) => {
        const variants = row.original.variants || [];

        if (variants.length === 0)
          return <span className="text-muted-foreground">-</span>;

        return (
          <div className="flex flex-wrap gap-1">
            {variants.map((v) => (
              <Badge key={v.id} variant={"outline"}>{v.sizeLabel}</Badge>
            ))}
          </div>
        );
      },
    },
    {
      accessorKey: "actions",
      header: t("tables.products.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.ADMIN_PRODUCTS_UPDATE}/${row.original.slug}`}>
              <Edit />
            </Link>
          </Button>
          {
            <Button
              size={"icon-sm"}
              variant={"destructive"}
              onClick={() => setOpenModal(true)}
            >
              <Trash2 />
            </Button>
          }
          <ConfirmModal
            variant="destructive"
            title={t("modals.delete.title")}
            description={t("modals.delete.description", {
              item: t("modals.delete.items.product"),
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
