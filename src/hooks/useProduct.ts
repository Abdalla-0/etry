import { useState } from "react";
import { TProduct, TCartItem } from "@/lib/types";

export const useProduct = (product: TProduct | TCartItem) => {
  // selected variant
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || null,
  );

  // prices calculation
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const finalPrice = product.discount
    ? currentPrice - product.discount
    : currentPrice;

  // stock check
  const inStock = (selectedVariant?.stock ?? product.stock) > 0;

  // cart item
  const cartItemPayload = {
    ...product,
    variantId: selectedVariant?.id,
    sizeLabel: selectedVariant?.sizeLabel,
    price: currentPrice,
    stock: selectedVariant?.stock ?? product.stock,
  };

  return {
    selectedVariant,
    setSelectedVariant,
    currentPrice,
    finalPrice,
    inStock,
    cartItemPayload,
  };
};
