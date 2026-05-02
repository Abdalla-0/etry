"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { UserRole } from "@prisma/client";
import { UserStatus } from "@/generated/prisma/enums";

export const actionUpdateUserRole = async (
  userId: string,
  newRole: UserRole,
) => {
  try {
    const user = await requireAdmin();

    if (user?.id === userId) {
      return { error: "لا يمكنك تغيير صلاحية حسابك الشخصي من هنا" };
    }

    await prisma.user.update({
      where: { id: userId },
      data: { role: newRole },
    });

    revalidatePath("/admin/users");
    return { success: "تم تحديث الصلاحية بنجاح" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "فشل في تحديث الصلاحية",
    };
  }
};

export const actionUpdateUserStatus = async (
  userId: string,
  newStatus: UserStatus,
) => {
  const user = await requireAdmin();

  if (user?.id === userId) {
    return { error: "لا يمكنك تغيير صلاحية حسابك الشخصي من هنا" };
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { status: newStatus },
    });

    revalidatePath("/admin/users");
    return { success: "تم تحديث حالة المستخدم بنجاح" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "فشل في تحديث الحالة",
    };
  }
};
