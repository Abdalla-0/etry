"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { UserRole } from "@/generated/prisma/enums";
import { UserStatus } from "@/generated/prisma/enums";
import { Routes } from "@/constants/enums";

export const actionUpdateUserRole = async (
  userId: string,
  newRole: UserRole,
) => {
  try {
    const admin = await requireAdmin();

    if (admin?.id === userId) {
      return {
        success: false,
        message: "shared.messages.cannotUpdateYourRole",
      };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return {
        success: false,
        message: "shared.messages.userNotFound",
      };
    }

    await prisma.user.update({
      where: { id: userId },
      data: { role: newRole },
    });

    revalidatePath(Routes.ADMIN_USERS);
    return { success: true, message: "shared.messages.roleUpdated" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
};

export const actionUpdateUserStatus = async (
  userId: string,
  newStatus: UserStatus,
) => {
  try {
    const admin = await requireAdmin();

    if (admin?.id === userId) {
      return { error: "shared.messages.cannotUpdateYourStatus" };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return {
        success: false,
        message: "shared.messages.userNotFound",
      };
    }

    await prisma.user.update({
      where: { id: userId },
      data: { status: newStatus },
    });

    revalidatePath(Routes.ADMIN_USERS);
    return { success: true, message: "shared.messages.statusUpdated" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
};
