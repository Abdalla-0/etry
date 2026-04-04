"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { categorySchema } from "@/validation/category";
import { revalidatePath } from "next/cache";

export const actionUpdateCategory = async (formData: FormData, id: string) => {
  try {
    const name = formData.get("name") as string;
    const imageFile = formData.get("image") as File | null;
    const translations = formData.get("translations") as string;
    const locale = formData.get("locale") as string;

    const rawData = {
      name,
      image: imageFile,
      translations: JSON.parse(translations),
    };

    const validation = categorySchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }

    const category = await prisma.category.findUnique({ where: { id } });
    if (!category)
      return { success: false, message: "messages.categoryNotFound" };

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "categories",
        publicId: validation.data.translations[0].title,
      });
    }

    await prisma.category.update({
      where: { id },
      data: {
        ...(imageUrl && { image: imageUrl }),
        translations: {
          upsert: validation.data.translations?.map((t) => ({
            where: {
              categoryId_language: { categoryId: id, language: locale },
            },
            create: {
              language: locale,
              title: t.title,
            },
            update: {
              title: t.title,
            },
          })),
        },
      },
    });

    revalidatePath(Routes.ADMIN_CATEGORIES);

    return { success: true, message: "messages.categoryUpdated" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
