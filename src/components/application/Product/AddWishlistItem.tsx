"use client";
import { TProduct } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlistItem } from "@/store/wishlist/wishlistSlice";
import { Heart, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  product: TProduct;
};
const AddWishlistItem = ({ product }: Props) => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations("shared.messages");

  const items = useAppSelector((state) => state.wishlist.items);

  const isLiked = !!items[product.id];
  const addToWishHandler = (e: React.MouseEvent) => {
    setIsLoading(true);
    e.stopPropagation();
    dispatch(toggleWishlistItem(product.id));
    setIsLoading(false);

    if (!isLiked) {
      toast.success(t("addedToWishlist"));
    } else {
      toast.info(t("removedFromWishlist"));
    }
  };

  return (
    <button
      className="element-center size-10 shadow-sm rounded-full bg-black/50 absolute top-4 end-4 cursor-pointer transition-all z-10"
      onClick={addToWishHandler}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="text-primary animate-spin" />
      ) : (
        <Heart
          className={`text-primary transition-all ${isLiked && "fill-primary"}`}
        />
      )}
    </button>
  );
};

export default AddWishlistItem;
