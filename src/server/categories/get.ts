"use server";
import prisma from "@/lib/prisma";

export const actionGetCategories = async (locale: string, limit?: number) => {
  try {
    const categories = await prisma.category.findMany({
      ...(limit && { take: limit }),
      include: {
        translations: {
          where: { language: locale },
        },
      },
    });
    return categories;
  } catch (error) {
    console.log(error);
  }
};

export const actionGetSingleCategory = async (slug: string, locale: string) => {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
      },
    });
    return category;
  } catch (error) {
    console.log(error);
  }
};
