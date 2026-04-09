"use server";
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { IProductFilterOptions } from "@/lib/types";

export const actionGetProducts = async (
  locale: string,
  {
    limit,
    category,
    priceRange,
    pageNumber,
    rating,
  }: IProductFilterOptions = {},
) => {
  try {
    let minPrice = 0;
    let maxPrice = 1000000;
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      minPrice = min || 0;
      maxPrice = max || 1000000;
    }

    const where: Prisma.ProductWhereInput = {
      ...(priceRange && {
        price: {
          gte: minPrice,
          lte: maxPrice,
        },
      }),
      ...(rating && {
        averageRating: {
          gte: Number(rating),
        },
      }),
      ...(category && {
        categories: {
          some: {
            category: {
              slug: {
                contains: category,
                mode: "insensitive",
              },
              translations: {
                some: {
                  language: locale,
                },
              },
            },
          },
        },
      }),
    };

    const [products, totalCount] = await Promise.all([
      prisma.product.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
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
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.count({ where }),
    ]);
    return {
      products,
      totalCount,
      totalPages: limit ? Math.ceil(totalCount / limit) : 1,
    };
  } catch (error) {
    console.log(error);
    throw new Error("messages.wrong");
  }
};

export async function getSearchProducts(locale: string, query: string) {
  if (!query) return [];

  const products = await prisma.product.findMany({
    where: {
      OR: [
        {
          translations: {
            some: {
              title: {
                contains: query,
                mode: "insensitive",
              },
            },
          },
        },
        {
          slug: {
            contains: query,
            mode: "insensitive",
          },
        },
      ],
    },
    include: {
      translations: {
        where: {
          language: locale,
        },
      },
      categories: {
        include: {
          category: {
            include: {
              translations: {
                where: { language: locale },
              },
            },
          },
        },
      },
      variants: true,
    },
  });

  return products;
}

export const actionGetSingleProduct = async (slug: string, locale: string) => {
  try {
    const products = await prisma.product.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
        categories: {
          include: {
            category: {
              include: {
                translations: {
                  where: { language: locale },
                },
              },
            },
          },
        },
        variants: true,
      },
    });
    return products;
  } catch (error) {
    console.log(error);
  }
};
