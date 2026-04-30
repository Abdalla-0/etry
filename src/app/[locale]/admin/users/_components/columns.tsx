"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { AdminUserTableData } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2, User2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Props = {
  onDelete: (row: AdminUserTableData) => void;
};
export const GetColumns = ({
  onDelete,
}: Props): ColumnDef<AdminUserTableData>[] => {
  const t = useTranslations();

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
      accessorKey: "image",
      header: t("tables.users.columns.image"),
      cell: ({ row }) => {
        return (
          <div className="element-center relative size-15 rounded-full overflow-hidden border border-muted">
            {row.original?.image ? (
              <Image
                src={row.original?.image || ""}
                fill
                alt="Category Image"
              />
            ) : (
              <User2 size={24} className="text-muted" />
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "name",
      header: t("tables.users.columns.name"),
      cell: ({ row }) => {
        return <span>{row.original?.name}</span>;
      },
    },
    {
      accessorKey: "email",
      header: t("tables.users.columns.email"),
      cell: ({ row }) => {
        return <span>{row.original?.email}</span>;
      },
    },
    {
      accessorKey: "role",
      header: t("tables.users.columns.role"),
      cell: ({ row }) => {
        return <span>{row.original?.role}</span>;
      },
    },
    {
      accessorKey: "status",
      header: t("tables.users.columns.status"),
      cell: ({ row }) => {
        const isActive = row.original?.status === "ACTIVE";
        return (
          <Badge variant={isActive ? "success" : "destructive"}>
            {t(
              `tables.users.statuses.${isActive ? "active" : "banned"}`,
            )}
          </Badge>
        );
      },
    },

    {
      accessorKey: "actions",
      header: t("tables.users.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.ADMIN_USER_PROFILE}/${row.original.id}`}>
              <Eye />
            </Link>
          </Button>
          {
            <Button
              size={"icon-sm"}
              variant={"destructive"}
              onClick={() => onDelete(row.original)}
            >
              <Trash2 />
            </Button>
          }
        </div>
      ),
    },
  ];
};
