"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired, generateSlug } from "@/lib/utils";
import { addProductSchema } from "@/validation/product";

export const actionAddProduct = async (formData: FormData) => {
  try {
    await requireAdmin();
    const name = formData.get("name") as string;
    const imageFile = formData.get("image") as File | null;
    const price = formData.get("price") as string;
    const maxPrice = formData.get("maxPrice") as string;
    const discount = formData.get("discount") as string;
    const stock = formData.get("stock") as string;
    // const gallery = formData.getAll("gallery");
    // const isPublished = formData.get("isPublished") === "true";
    const categories = formData.get("categories");
    const variants = formData.get("variants");
    const translations = formData.get("translations") as string;
    const locale = formData.get("locale") as string;

    const rawData = {
      name,
      image: imageFile,
      price: Number(price),
      maxPrice: Number(maxPrice),
      discount: Number(discount),
      stock: Number(stock),
      // gallery: gallery.map((image) => JSON.parse(image as string)),
      // isPublished,
      // categories: categories.map((category) => JSON.parse(category as string)),
      categories: JSON.parse(categories as string),
      variants: JSON.parse(variants as string),

      translations: JSON.parse(translations),
    };

    const validation = addProductSchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }
    const categoryIds = validation.data.categories;

    let imageUrl = "";
    const galleryUrls: string[] = [];

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "products",
        publicId: validation.data.translations[0].title,
      });
    }

    if (!imageUrl) return { success: false, message: "messages.error" };
    // check if product has variants
    const hasVariants =
      validation.data.variants && validation.data.variants.length > 0;
    // price
    const finalPrice = hasVariants
      ? Math.min(...validation.data.variants.map((v) => v.price))
      : validation.data.price;
    // max price
    const finalMaxPrice = hasVariants
      ? Math.max(...validation.data.variants.map((v) => v.price))
      : validation.data.price;
    // discount
    const finalDiscount = hasVariants
      ? validation.data.variants.find((v) => v.price === finalPrice)
          ?.discount || 0
      : validation.data.discount;
    // stock
    const finalStock = hasVariants
      ? validation.data.variants.reduce((sum, v) => sum + v.stock, 0)
      : validation.data.stock;

    await prisma.product.create({
      data: {
        slug: generateSlug(name),
        name,
        price: finalPrice,
        maxPrice: finalMaxPrice,
        discount: finalDiscount,
        stock: finalStock,
        gallery: galleryUrls,
        // isPublished: validation.data.isPublished,
        image: imageUrl,
        translations: {
          create: {
            language: locale,
            title: validation.data.translations[0].title,
            description: validation.data.translations[0].description,
            longTitle: validation.data.translations[0].longTitle,
            longDescription: validation.data.translations[0].longDescription,
          },
        },
        categories: {
          create: categoryIds?.map((categoryId) => ({
            categoryId,
          })),
        },
        variants: {
          create: validation.data.variants,
        },
      },
    });

    return { success: true, message: "messages.productAdded" };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
