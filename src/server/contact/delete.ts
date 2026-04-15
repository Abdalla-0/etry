"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";

export const actionDeleteContactMessage = async (id: string) => {
  try {
    await requireAdmin();
    const message = await prisma.contact.findUnique({ where: { id } });
    if (!message) return { success: false, message: "admin.messages.notFound" };
    await prisma.contact.delete({ where: { id } });
    revalidatePath(Routes.ADMIN_MESSAGES);
    return { success: true, message: "admin.messages.messageDeleted" };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.error("Error fetching contact:", error);
    return { success: false, message: "admin.messages.error" };
  }
};
