"use client";
import { TProduct } from "@/lib/types";
import { actionToggleUserWishlist } from "@/server/wishlist/toggle";
import { Heart, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

type Props = {
  product: TProduct;
  initialIsLiked: boolean;
};
const AddWishlistItem = ({ product, initialIsLiked }: Props) => {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("shared.messages");

  const handleClick = () => {
    startTransition(async () => {
      try {
        const res = await actionToggleUserWishlist(product.id);
        if (res.success) {
          setIsLiked(res.isLiked ?? false);
          toast.success(t(res.message));
        } else {
          toast.error(t(res.message));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("error"));
      }
    });
  };

  return (
    <button
      className="element-center size-10 shadow-sm rounded-full bg-black/50 cursor-pointer transition-all"
      onClick={handleClick}
      disabled={isPending}
    >
      {isPending ? (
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
