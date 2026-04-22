"use server";

import prisma from "@/lib/prisma";
import { requireUser } from "../server-utils";
type Pagination = {
  skip?: number;
  take?: number;
};

export async function actionGetProductReviews(
  productId: string,
  pagination?: Pagination,
) {
  try {
    const user = await requireUser();
    const userId = user?.id;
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
    return {
      success: false,
      message: "shared.messages.error",
      data: [],
      totalCount: 0,
    };
  }
}

export async function actionGetTestimonilasReviews(limit: number = 5) {
  try {
    const reviews = await prisma.review.findMany({
      take: limit,
      orderBy: { rating: "desc" },
      include: {
        user: { select: { name: true } },
        product: {
          select: {
            translations: {
              where: { language: "en" },
              select: { title: true },
            },
          },
        },
      },
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return {
      success: false,
      message: "shared.messages.error",
      data: [],
    };
  }
}
