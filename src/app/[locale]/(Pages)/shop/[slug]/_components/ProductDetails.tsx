"use client";

import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import AddWishlistItem from "@/components/application/Product/AddWishlistItem";
import ProductPrice from "@/components/application/Product/ProductPrice";
import ProductVarients from "@/components/application/Product/ProductVarients";
import ProductRate from "@/components/application/ProductRate";
import { useFormatCurrency } from "@/hooks/useFormatCurrency";
import { useProduct } from "@/hooks/useProduct";
import { TProduct } from "@/lib/types";
import { mapProductToCartItem } from "@/lib/utils";
import { getItemTotalPriceSelector } from "@/store/cart/selectors";
import { useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Props = {
  product: TProduct;
};

const ProductDetails = ({ product }: Props) => {
  const t = useTranslations("shared.productProps");
  const formatCurrency = useFormatCurrency();

  const {
    selectedVariant,
    setSelectedVariant,
    basePrice,
    finalPrice,
    hasDiscount,
    hasStock,
  } = useProduct(product);

  const cartItem = mapProductToCartItem(product, selectedVariant?.id);
  const productTotalPrice = useAppSelector(
    getItemTotalPriceSelector(product.id),
  );

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 lg:gap-10">
      <div className="xl:col-span-2 max-h-125 h-125 relative rounded-lg overflow-hidden">
        <Image
          src={product?.image}
          alt="Product Image"
          fill
          className="object-cover"
        />
      </div>
      <div className="xl:col-span-3 flex flex-col gap-4">
        <div>
          <h1 className="text-3xl">{product.translations[0].title}</h1>
          <p className="text-muted-foreground">
            {product.translations[0].description}
          </p>
        </div>
        <hr />
        <div className="space-y-4">
          <div className="text-muted">
            {product.categories
              .map((cat) => cat.category.translations[0]?.title)
              .join(", ")}
          </div>
          <ProductRate
            rating={product.averageRating}
            reviewsCount={product.reviewsCount}
          />
          <div className="flex items-center gap-4 relative">
            <span className={hasStock ? "text-[#28D786]" : "text-destructive"}>
              {hasStock ? t("inStock") : t("stockOut")}
            </span>
            <AddWishlistItem
              product={product}
              initialIsLiked={product.isLiked ?? false}
            />
          </div>

          <ProductVarients
            variants={product.variants}
            selectedVariant={selectedVariant}
            setSelectedVariant={setSelectedVariant}
            t={t}
          />
        </div>

        <hr />

        <div className="flex justify-between gap-10 items-center">
          <ProductPrice
            basePrice={basePrice}
            finalPrice={finalPrice}
            hasDiscount={hasDiscount}
          />
          <BtnAddCartItem product={cartItem} />
        </div>

        <hr />

        <div className="flex justify-between gap-10">
          <span className="h6 font-bold text-lg">{t("subtotal")}</span>
          <span className="h6 font-bold text-lg text-primary">
            {formatCurrency(productTotalPrice || finalPrice)}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
