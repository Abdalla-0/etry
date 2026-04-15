"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationComponent from "@/components/shared/PaginationComponent";
import type { TAdminMessages } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { actionDeleteContactMessage } from "@/server/contact/delete";
import { useRouter } from "@/i18n/navigation";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import { actionMarkAsRead } from "@/server/contact/get";

const PREVIEW_LEN = 72;

type Props = {
  items: TAdminMessages[];
  totalPages: number;
  pageNumber: number;
  route: string;
  locale: string;
};

const ContactMessagesTable = ({
  items,
  totalPages,
  pageNumber,
  route,
  locale,
}: Props) => {
  const t = useTranslations();
  const [activeRow, setActiveRow] = useState<TAdminMessages | null>(null);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [openModal, setOpenModal] = useState(false);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));

  const preview = (text: string) =>
    text.length <= PREVIEW_LEN ? text : `${text.slice(0, PREVIEW_LEN)}…`;

  const pagesCount =
    totalPages > 0 ? Array.from({ length: totalPages }, (_, i) => i + 1) : [1];

  const handleView = (message: TAdminMessages) => {
    setActiveRow(message);
    if (!message.isRead) {
      startTransition(async () => {
        try {
          const result = await actionMarkAsRead(message.id);
          if (result?.success) {
            router.refresh();
          }
        } catch (error) {
          console.error("Failed to mark as read", error);
        }
      });
    }
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        const result = await actionDeleteContactMessage(id);
        if (result?.success) {
          setActiveRow(null);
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

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-start">ID</TableHead>
            <TableHead className="text-start">
              {t("admin.contact.columns.name")}
            </TableHead>
            <TableHead className="text-start">
              {t("admin.contact.columns.email")}
            </TableHead>
            <TableHead className="hidden md:table-cell max-w-56 text-start">
              {t("admin.contact.columns.preview")}
            </TableHead>
            <TableHead className="hidden sm:table-cell text-start">
              {t("admin.contact.columns.date")}
            </TableHead>
            <TableHead className="text-start">
              {t("admin.contact.columns.actions")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-10">
                {t("admin.contact.empty")}
              </TableCell>
            </TableRow>
          ) : (
            items?.map((message, i) => (
              <TableRow
                key={message.id}
                className={`${!message.isRead && "text-muted-foreground bg-card"}`}
              >
                <TableCell className="font-medium">{i + 1}</TableCell>
                <TableCell className="font-medium">{message.name}</TableCell>
                <TableCell className="text-muted-foreground max-w-40 truncate">
                  {message.email}
                </TableCell>
                <TableCell className="hidden md:table-cell max-w-56 text-muted-foreground">
                  <span className="line-clamp-2 whitespace-normal">
                    {preview(message.message)}
                  </span>
                </TableCell>
                <TableCell className="hidden sm:table-cell text-muted-foreground whitespace-nowrap">
                  {formatDate(message.createdAt)}
                </TableCell>
                <TableCell className="text-start">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleView(message)}
                    className="me-2"
                  >
                    {t("admin.contact.view")}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => setOpenModal(true)}
                  >
                    {t("admin.contact.delete")}
                  </Button>
                  <ConfirmModal
                    variant="destructive"
                    title={t("modals.delete.title")}
                    description={t("modals.delete.description", {
                      item: t("modals.delete.items.message"),
                    })}
                    isPending={isPending}
                    open={openModal}
                    setOpen={setOpenModal}
                    onConfirm={() => handleDelete(message.id)}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Dialog
        open={activeRow !== null}
        onOpenChange={(open) => {
          if (!open) setActiveRow(null);
        }}
      >
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("admin.contact.dialogTitle")}</DialogTitle>
            <DialogDescription className="sr-only">
              {t("admin.contact.dialogDescription")}
            </DialogDescription>
          </DialogHeader>
          {activeRow && (
            <>
              <div className="grid gap-3 text-sm font-medium">
                <div>
                  {t("admin.contact.columns.name")}: {activeRow.name}
                </div>
                <div>
                  {t("admin.contact.columns.email")}: {activeRow.email}
                </div>
                <div>
                  {t("admin.contact.columns.date")}:{" "}
                  {formatDate(activeRow.createdAt)}
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-muted-foreground mb-1">
                    {t("admin.contact.fullMessage")}
                  </p>
                  <p className="whitespace-pre-wrap wrap-break-word">
                    {activeRow.message}
                  </p>
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setActiveRow(null)}
                >
                  {t("admin.contact.close")}
                </Button>
                <Button asChild>
                  {/* <a href={mailtoHref}>{t("admin.contact.replyViaEmail")}</a> */}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <PaginationComponent
            pagesCount={pagesCount}
            pageNumber={pageNumber}
            route={route}
          />
        </div>
      )}
    </>
  );
};

export default ContactMessagesTable;
