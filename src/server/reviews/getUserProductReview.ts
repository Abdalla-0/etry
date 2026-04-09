"use server";

import prisma from "@/lib/prisma";

export async function actionGetUserProductReview(
  productId: string,
  userId: string,
) {
  try {
    const review = await prisma.review.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
      select: {
        rating: true,
        comment: true,
      },
    });
    return review;
  } catch (error) {
    console.error("Error fetching user review:", error);
    return null;
  }
}
