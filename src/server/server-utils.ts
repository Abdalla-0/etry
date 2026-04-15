"use server";
import { auth } from "@/auth";
import { UserRole } from "@/constants/enums";
import { AuthRequired } from "@/lib/utils";

export async function requireUser() {
  const session = await auth();

  const user = session?.user;

  if (!user) throw new AuthRequired("forms.messages.unauthorized");

  return user;
}

export async function requireAdmin() {
  const session = await auth();

  const user = session?.user;

  if (!user) throw new AuthRequired("forms.messages.unauthorized");

  if (user.role !== UserRole.ADMIN) {
    throw new AuthRequired("forms.messages.forbidden");
  }

  return user;
}
