"use server";

import prisma from "@/lib/prisma";

export async function actionGetWishlistProducts(
  locale: string,
  productIds: string[],
) {
  try {
    if (!productIds || productIds.length === 0) return [];

    const products = await prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
      },
      include: {
        translations: { where: { language: locale } },
        categories: {
          include: {
            category: {
              include: { translations: { where: { language: locale } } },
            },
          },
        },
        variants: true,
      },
    });

    return products;
  } catch (error) {
    console.error("Error fetching wishlist products:", error);
    return [];
  }
}
