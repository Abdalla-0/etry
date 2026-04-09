"use server";

import { auth } from "@/auth";
import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function actionDeleteReview(
  productId: string,
  productSlug: string,
) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return { success: false, message: "messages.userNotFound" };

    await prisma.$transaction(async (tx) => {
      // 1. delete review
      await tx.review.delete({
        where: {
          userId_productId: { userId, productId },
        },
      });

      // 2. recalculating the average rating
      const stats = await tx.review.aggregate({
        where: { productId },
        _avg: { rating: true },
        _count: { rating: true },
      });

      // 3. update product
      await tx.product.update({
        where: { id: productId },
        data: {
          averageRating: Math.round(stats._avg.rating ?? 0),
          reviewsCount: stats._count.rating,
        },
      });
    });

    revalidatePath(`${Routes.SHOP}/${productSlug}`);
    return { success: true, message: "shared.messages.reviewDeleted" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}
