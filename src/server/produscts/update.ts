"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { addProductSchema } from "@/validation/product";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";

export const actionUpdateProduct = async (formData: FormData, id: string) => {
  try {
    await requireAdmin();
    const name = formData.get("name") as string;
    const imageFile = formData.get("image") as File | null;
    const translations = formData.get("translations") as string;
    const price = formData.get("price") as string;
    const maxPrice = formData.get("maxPrice") as string;
    const discount = formData.get("discount") as string;
    const couponCode = formData.get("couponCode") as string;
    const couponDiscount = formData.get("couponDiscount") as string;
    const maxQuantity = formData.get("maxQuantity") as string;

    const stock = formData.get("stock") as string;
    const categories = formData.get("categories");
    const variants = formData.get("variants");
    // const gallery = formData.getAll("gallery");
    // const isPublished = formData.get("isPublished") === "true";
    const locale = formData.get("locale") as string;

    const rawData = {
      name,
      image: imageFile,
      price: Number(price),
      maxPrice: Number(maxPrice),
      discount: Number(discount),
      couponCode,
      couponDiscount,
      maxQuantity:
        maxQuantity === "" || maxQuantity === "null" || maxQuantity === "0"
          ? null
          : Number(maxQuantity),
      stock: Number(stock),
      // gallery: gallery.map((image) => JSON.parse(image as string)),
      // isPublished,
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

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product)
      return { success: false, message: "messages.productNotFound" };

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "products",
        publicId: validation.data.translations[0].title,
      });
    }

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

    await prisma.product.update({
      where: { id },
      data: {
        price: finalPrice,
        maxPrice: finalMaxPrice,
        discount: finalDiscount,
        stock: finalStock,
        couponCode: validation.data.couponCode,
        couponDiscount: validation.data.couponDiscount,
        maxQuantity: validation.data.maxQuantity,
        ...(imageUrl && { image: imageUrl }),
        translations: {
          upsert: {
            where: { productId_language: { productId: id, language: locale } },
            update: {
              title: validation.data.translations[0].title,
              description: validation.data.translations[0].description,
              longTitle: validation.data.translations[0].longTitle,
              longDescription: validation.data.translations[0].longDescription,
            },
            create: {
              language: locale,
              title: validation.data.translations[0].title,
              description: validation.data.translations[0].description,
              longTitle: validation.data.translations[0].longTitle,
              longDescription: validation.data.translations[0].longDescription,
            },
          },
        },
        categories: {
          deleteMany: {},
          create: validation.data.categories?.map((categoryId) => ({
            categoryId,
          })),
        },
        variants: {
          deleteMany: {},
          create: validation.data.variants?.map((variant) => ({
            size: variant.size,
            sizeLabel: variant.sizeLabel,
            price: variant.price,
            stock: variant.stock,
            discount: variant.discount,
          })),
        },
      },
    });
    revalidatePath(Routes.ADMIN_PRODUCTS);

    return { success: true, message: "messages.productUpdated" };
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
