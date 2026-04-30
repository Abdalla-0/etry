"use server";
import { auth } from "@/auth";
import { UserRole } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { AuthRequired } from "@/lib/utils";

export async function requireUser() {
  const session = await auth();

  const userFromSession = session?.user;

  if (!userFromSession) throw new AuthRequired("shared.messages.haveToLogin");

  const user = await prisma.user.findUnique({
    where: { id: userFromSession.id },
  });

  if (!user) {
    throw new AuthRequired("forms.messages.unauthorized");
  }

  if (!user || user.deletedAt) {
    throw new AuthRequired("shared.messages.userDeleted");
  }

  if (user.status === "BANNED") {
    throw new AuthRequired("shared.messages.userBanned");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== UserRole.ADMIN) {
    throw new AuthRequired("shared.messages.forbidden");
  }

  return user;
}
