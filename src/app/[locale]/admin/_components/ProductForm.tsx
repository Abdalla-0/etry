"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TCategory, TProduct } from "@/lib/types";
import { actionAddProduct } from "@/server/produscts";
import { actionUpdateProduct } from "@/server/produscts/update";
import {
  addProductSchema,
  TProductSchema,
  updateProductSchema,
} from "@/validation/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";
import CategoriesCheckboxes from "./CategoriesCheckboxes";
import SizesSelectOptions from "./SizesSelectOptions";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";

type Props = {
  type: "add" | "update";
  product?: TProduct;
  categories: TCategory[];
};
const ProductsForm = ({ type, product, categories }: Props) => {
  const t = useTranslations("forms");

  const [isPending, startTransition] = useTransition();

  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(
      type === "add" ? addProductSchema : updateProductSchema,
    ),
    defaultValues: {
      image: product?.image ?? "",
      name: product?.name ?? "",
      price: product?.price ?? 0,
      maxPrice: product?.maxPrice ?? 0,
      discount: product?.discount ?? 0,
      maxQuantity: product?.maxQuantity ?? "",
      stock: product?.stock ?? 0,
      couponCode: product?.couponCode ?? "",
      couponDiscount: product?.couponDiscount ?? "",
      categories: product?.categories
        ? product.categories.map((cat) => cat.categoryId)
        : [],
      variants:
        product?.variants?.map((variant) => ({
          size: variant.size,
          sizeLabel: variant.sizeLabel,
          price: variant.price,
          stock: variant.stock,
          discount: variant.discount,
        })) ?? [],
      // gallery: product?.gallery ?? [],
      // isPublished: product?.isPublished ?? false,
      translations: product?.translations?.map((tr) => ({
        title: tr.title ?? "",
        description: tr.description ?? "",
        longTitle: tr.longTitle ?? "",
        longDescription: tr.longDescription ?? "",
      })) ?? [
        { title: "", description: "", longTitle: "", longDescription: "" },
      ],
    },
  });

  const onSubmit = (data: TProductSchema) => {
    startTransition(async () => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (
          key === "translations" ||
          key === "gallery" ||
          key === "categories" ||
          key === "variants"
        ) {
          formData.append(key, JSON.stringify(value));
        } else if (key === "image" && value instanceof File) {
          formData.append(key, value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });
      formData.append("locale", locale);

      if (type === "add") {
        const res = await actionAddProduct(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateProduct(formData, String(product?.id));
        if (res.success) {
          toast.success(t(res.message));
        } else {
          toast.error(t(res.message));
        }
      }
    });
  };

  return (
    <Form {...form}>
      <form
        className="grid md:grid-cols-[auto_1fr] gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <UploadImage
          control={form.control}
          name="image"
          label="Upload Image"
          currentImage={product?.image as string | null}
        />
        <div className="min-w-0 space-y-6">
          <InputComponent
            control={form.control}
            name={"name"}
            label={t("labels.slug")}
            placeholder={t("placeholders.preferEnglish")}
            disabled={type === "update"}
          />
          <InputComponent
            control={form.control}
            name={`translations.${0}.title`}
            label={t("labels.title")}
          />
          <TextareaComponent
            control={form.control}
            name={`translations.${0}.description`}
            label={t("labels.description")}
          />

          <TextareaComponent
            control={form.control}
            name={`translations.${0}.longDescription`}
            label={t("labels.longDescription")}
          />

          <div className="grid grid-cols-2 gap-6">
            <InputComponent
              control={form.control}
              name={"price"}
              label={t("labels.price")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"maxPrice"}
              label={t("labels.maxPrice")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"maxQuantity"}
              label={t("labels.maxQuantity")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"discount"}
              label={t("labels.discount")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"stock"}
              label={t("labels.stock")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"couponCode"}
              label={t("labels.couponCode")}
            />
            <InputComponent
              control={form.control}
              name={"couponDiscount"}
              label={t("labels.couponDiscount")}
              type="number"
            />
          </div>

          <CategoriesCheckboxes
            name="categories"
            control={form.control}
            categories={categories}
            label={t("labels.categories")}
          />
          <SizesSelectOptions
            control={form.control}
            name={"variants"}
            label={t("labels.size")}
          />
          <Button
            size={"lg"}
            type="submit"
            className="mt-6 text-xl font-medium w-full"
            disabled={isPending}
          >
            {t(isPending ? "messages.loading" : "actions.save")}
          </Button>
          <BtnBack title={t("actions.back")} isPending={isPending} />
        </div>
      </form>
    </Form>
  );
};

export default ProductsForm;
