import z from "zod";
import { imageSchema } from "./image";

const ProductSizeValueEnum = z.enum([
  "SIZE_10ML",
  "SIZE_25ML",
  "SIZE_30ML",
  "SIZE_50ML",
  "SIZE_100ML",
]);

const VariantSchema = z.object({
  size: ProductSizeValueEnum,
  sizeLabel: z.coerce
    .string()
    .min(1, { message: "forms.validations.sizeLabelRequired" }),
  price: z.coerce.number().min(1),
  stock: z.coerce.number().min(0),
  discount: z.coerce.number().optional(),
});

const productTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),
  description: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.description.required" }),
  longTitle: z.string().trim().optional(),
  longDescription: z.string().trim().optional(),
});

const productSchema = z.object({
  image: imageSchema(),
  name: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.slug.required" }),
  price: z.coerce
    .number()
    .min(0, { message: "forms.validations.price.required" }),
  maxPrice: z.coerce
    .number()
    .min(0, { message: "forms.validations.price.required" }),
  discount: z.coerce.number().optional(),
  couponCode: z.string().optional(),
  couponDiscount: z.coerce.number().optional(),
  maxQuantity: z.coerce.number().optional(),
  stock: z.coerce
    .number()
    .min(0, { message: "forms.validations.stock.required" }),

  // gallery: z.array(imageSchema()).optional(),
  // isPublished: z.boolean().optional(),
  categories: z.array(z.string()),
  variants: z
    .array(VariantSchema)
    .optional()
    .default([])
    .refine(
      (arr) =>
        arr.length === 0 ||
        arr.every((v) => v.size && v.price >= 1 && v.stock >= 0),
      {
        message: "All variants must have size, price, and stock",
      },
    ),
  // categories: z.array(z.string()).min(1, "forms.validations.category.required"),
  translations: z.array(productTranslationsSchema),
});

export const addProductSchema = productSchema.extend({
  image: imageSchema(true),
});

export const updateProductSchema = productSchema.extend({
  image: imageSchema(),
});

export type TProductSchema = z.infer<typeof productSchema>;
