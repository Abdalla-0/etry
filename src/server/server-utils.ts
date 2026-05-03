"use server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { AuthRequired } from "@/lib/utils";
import { UserRole } from "@/generated/prisma/enums";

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

export const actionGetAdminNavCounts = async () => {
  try {
    await requireAdmin();

    const [unreadMessages, unreadReviews, unreadOrders] = await Promise.all([
      // Unread messages
      prisma.contact.count({
        where: { isRead: false },
      }),
      // Unread reviews
      prisma.review.count({
        where: { isRead: false },
      }),
      // Unread orders
      prisma.order.count({ where: { status: "PENDING" } }),
    ]);

    return {
      success: true,
      data: {
        messages: unreadMessages || 0,
        reviews: unreadReviews || 0,
        orders: unreadOrders || 0,
      },
    };
  } catch (error) {
    console.error("Error fetching admin nav counts:", error);

    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
      data: {
        messages: 0,
        reviews: 0,
        orders: 0,
      },
    };
  }
};
