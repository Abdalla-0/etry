"use client";
import AddCartItemModal from "@/components/shared/Modals/AddCartItemModal";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TProduct } from "@/lib/types";
import { useTranslations } from "next-intl";
import Image from "next/image";
import ProductRate from "../ProductRate";
import AddWishlistItem from "./AddWishlistItem";
import ProductPrice from "./ProductPrice";

type Props = {
  product: TProduct;
};
const ProductCard = ({ product }: Props) => {
  const { basePrice, finalPrice, hasDiscount, hasStock } =
    getProductData(product);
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
        {hasStock ? (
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
            <ProductPrice
              basePrice={basePrice}
              finalPrice={finalPrice}
              hasDiscount={hasDiscount}
            />
          </div>
          <AddCartItemModal product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
