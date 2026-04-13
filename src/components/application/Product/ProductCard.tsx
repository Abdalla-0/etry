"use client";
import AddCartItemModal from "@/components/shared/Modals/AddCartItemModal";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TProduct } from "@/lib/types";
import { useTranslations } from "next-intl";
import Image from "next/image";
import ProductRate from "../ProductRate";
import AddWishlistItem from "./AddWishlistItem";
type Props = {
  product: TProduct;
};
const Product = ({ product }: Props) => {
  const t = useTranslations("shared.productProps");
  return (
    <div className="relative rounded-2xl overflow-hidden">
      <div className="absolute top-4 end-4 z-10">
        <AddWishlistItem
          product={product}
          initialIsLiked={product.isLiked ?? false}
        />
      </div>
      <Link
        href={`${Routes.SHOP}/${product.slug}`}
        className="block relative min-w-79.5 min-h-70"
      >
        <Image
          src={product?.image}
          alt={"Product Image"}
          fill
          className="object-cover"
        />
      </Link>
      <div className="grid gap-2 p-4 bg-layer-gradient">
        <div className="text-muted line-clamp-1">
          {product?.categories
            .map((cat) => cat.category.translations[0]?.title)
            .join(", ")}
        </div>
        <ProductRate
          rating={product.averageRating}
          reviewsCount={product.reviewsCount}
        />
        {product?.stock > 0 || product?.variants?.some((v) => v.stock > 0) ? (
          <p className="text-muted text-sm">{t("inStock")}</p>
        ) : (
          <p className="text-destructive text-sm">{t("stockOut")}</p>
        )}
        <div className="flex justify-between items-center gap-4">
          <div>
            <Link href={`${Routes.SHOP}/${product.slug}`}>
              <h3 className="text-foreground h6 line-clamp-1">
                {product.translations[0]?.title}
              </h3>
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg flex items-center gap-1">
                EGP{" "}
                {product.discount
                  ? product.price - product.discount
                  : product.price}
              </span>
              {product.discount && product.discount > 0 ? (
                <del className="text-muted line-through">
                  EGP{product.price}
                </del>
              ) : null}
            </div>
          </div>
          <AddCartItemModal product={product} />
        </div>
      </div>
    </div>
  );
};

export default Product;
