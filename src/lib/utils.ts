import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import slugify from "slugify";
import crypto from "crypto";
import { TCartItem, TProduct } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateSlug(name: string) {
  if (!name) throw new Error("Name is required");

  const base = slugify(name, {
    lower: true,
    strict: true,
  });

  const key = crypto.randomBytes(3).toString("hex");

  return `${base}-${key}`;
}

export const mapProductToCartItem = (
  product: TProduct,
  variantId?: string,
): TCartItem => {
  const variant = product.variants?.find((v) => v.id === variantId);

  return {
    slug: product.slug,
    productId: product.id,
    variantId: variant?.id,
    title: product.translations?.[0]?.title || "",
    description: product.translations?.[0]?.description || "",
    image: product.image,
    categories: product.categories.map(
      (cat) => cat.category.translations[0]?.title || "",
    ),
    price: variant?.price ?? product.price,
    discount: product.discount || 0,
    sizeLabel: variant?.sizeLabel,
    stock: variant?.stock ?? product.stock,
    maxQuantity: product.maxQuantity || 0,
  };
};
