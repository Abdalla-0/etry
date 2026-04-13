"use server";
import { auth } from "@/auth";
import { UserRole } from "@/constants/enums";

export async function requireUser() {
  const session = await auth();

  const user = session?.user;

  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}
export async function requireAdmin() {
  const session = await auth();

  const user = session?.user;

  if (!user) {
    throw new Error("Unauthorized");
  }

  if (user.role !== UserRole.ADMIN) {
    throw new Error("Forbidden");
  }

  return user;
}
