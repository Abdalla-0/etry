"use client";
import { Button } from "@/components/ui/button";
import { TCartItem } from "@/lib/types";
import {
  addCartItem,
  minusCartItem,
  removeCartItem,
} from "@/store/cart/cartSlice";
import { getItemQuantitySelector } from "@/store/cart/selectors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { MinusIcon, PlusIcon, ShoppingBag, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
type Props = {
  product: TCartItem;
  inStock?: boolean;
  page?: string;
};
const BtnAddCartItem = ({ product, page }: Props) => {
  const { productId, stock, maxQuantity } = product;

  const itemQuantity = useAppSelector((state) =>
    getItemQuantitySelector(productId, product.variantId)(state),
  );

  const t = useTranslations("shared.productProps");
  const tMessages = useTranslations("shared.messages");
  const dispatch = useAppDispatch();
  const limit =
    maxQuantity && maxQuantity > 0 ? Math.min(stock, maxQuantity) : stock;

  const [isLoading, setIsLoading] = useState(false);

  const addCartItemHandler = () => {
    if (itemQuantity >= limit) {
      if (maxQuantity && maxQuantity > 0 && itemQuantity >= maxQuantity) {
        toast.error(tMessages("reachedMax"));
      } else {
        toast.error(tMessages("reachedStock"));
      }
      return;
    }
    setIsLoading(true);

    dispatch(addCartItem(product));
    setIsLoading(false);
    if (itemQuantity >= 1) {
      toast.success(tMessages("plusToCart"));
    } else {
      toast.success(tMessages("addedToCart"));
    }
  };
  const removeCartItemHandler = () => {
    if (itemQuantity === 1 && page === "cart") {
      dispatch(
        removeCartItem({
          productId,
          variantId: product.variantId,
        }),
      );
    } else {
      dispatch(minusCartItem(product));
    }

    if (itemQuantity > 1) {
      toast.success(tMessages("minusFromCart"));
    } else {
      toast.success(tMessages("removedFromCart"));
    }
  };
  return (
    <div className={`${page !== "cart" && "min-w-35"}`}>
      {
        // add to cart button fro product page
        itemQuantity === 0 && page !== "cart" ? (
          <Button
            onClick={addCartItemHandler}
            disabled={stock === 0 || isLoading}
          >
            <ShoppingBag className={"mb-1"} />
            {t("addCartItem")}
          </Button>
        ) : (
          <div className={`${page !== "cart" && "min-h-9"}`}>
            <div className="flex items-center border border-dashed border-foreground rounded size-fit">
              <Button
                variant={"ghost"}
                className="w-8 h-7"
                onClick={removeCartItemHandler}
              >
                {page === "cart" && itemQuantity === 1 ? (
                  <Trash />
                ) : (
                  <MinusIcon />
                )}
              </Button>
              <input
                className="text-center border-x w-8 h-7 border-foreground"
                value={itemQuantity}
                readOnly
              />
              <Button
                variant={"ghost"}
                className="w-8 h-7"
                onClick={addCartItemHandler}
                disabled={stock === 0 || isLoading}
              >
                <PlusIcon />
              </Button>
            </div>
          </div>
        )
      }
    </div>
  );
};

export default BtnAddCartItem;
