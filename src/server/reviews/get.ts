"use server";

import prisma from "@/lib/prisma";
type Pagination = {
  skip?: number;
  take?: number;
};

export async function actionGetProductReviews(
  productId: string,
  pagination?: Pagination,
  userId?: string,
) {
  try {
    const [reviews, totalCount] = await Promise.all([
      prisma.review.findMany({
        where: {
          ...(productId && { productId }),
          ...(userId && { userId }),
        },
        skip: pagination?.skip,
        take: pagination?.take,
        include: {
          user: { select: { name: true, image: true } },
          product: productId ? false : { select: { translations: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.review.count({
        where: {
          ...(productId && { productId }),
          ...(userId && { userId }),
        },
      }),
    ]);

    return { success: true, data: reviews, totalCount };
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return { success: false, message: "shared.messages.error", data: [], totalCount: 0 };
  }
}
