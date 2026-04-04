"use client";
import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import ProductVarients from "@/components/application/Product/ProductVarients";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { useProduct } from "@/hooks/useProduct";
import { Link } from "@/i18n/navigation";
import { TProduct } from "@/lib/types";
import { mapProductToCartItem } from "@/lib/utils";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { GlobalModal } from "./GlobalModal";

type Props = {
  product: TProduct;
};

const AddCartItemModal = ({ product }: Props) => {
  const t = useTranslations("shared.productProps");
  const [open, setOpen] = useState(false);

  const {
    selectedVariant,
    setSelectedVariant,
    finalPrice,
    currentPrice,
    inStock,
    // cartItemPayload,
  } = useProduct(product);

  const currentProductToAddToCart = {
    ...product,
    variantId: selectedVariant?.id,
    sizeLabel: selectedVariant?.sizeLabel,
    price: selectedVariant?.price || product.price,
    stock: selectedVariant?.stock ?? product.stock,
  };
  const cartItem = mapProductToCartItem(
    currentProductToAddToCart,
    selectedVariant?.id,
  );
  return (
    <GlobalModal
      open={open}
      setOpen={setOpen}
      trigger={
        <Button size={"icon-xl"} className="shadow-brand" disabled={!inStock}>
          <ShoppingCart className="size-6 stroke-black/50" />
        </Button>
      }
    >
      <div className="flex flex-col items-center gap-2 text-center min-w-0">
        <Image
          src={product?.image}
          alt="Product Image"
          width={200}
          height={200}
          className="object-contain col-auto rounded-lg border border-primary border-dashed"
        />
        <h1 className="h5">{product.translations[0].title}</h1>
        <p className="text-sm">{product.translations[0].description}</p>
        <ProductVarients
          variants={product.variants || []}
          selectedVariant={selectedVariant}
          setSelectedVariant={setSelectedVariant}
          t={t}
        />
        <div className="flex justify-between items-center mt-4 text-sm max-sm:w-full">
          <div className="flex items-center gap-2 min-w-40">
            <span>EGP {finalPrice}</span>
            {product.discount && product.discount > 0 && (
              <del className="line-through text-muted">EGP {currentPrice}</del>
            )}
          </div>
          <BtnAddCartItem product={cartItem} />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 border-t border-muted/20 pt-4 w-full">
          <Button asChild variant={"outline"}>
            <Link href={Routes.CART} target="_blank">
              {t("viewCart")} <ShoppingBag />
            </Link>
          </Button>
          <Button variant={"secondary"} onClick={() => setOpen(false)}>
            {t("countinueShopping")}
          </Button>
        </div>
      </div>
    </GlobalModal>
  );
};

export default AddCartItemModal;
