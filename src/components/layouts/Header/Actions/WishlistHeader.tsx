"use client";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { useAppSelector } from "@/store/hooks";
import { getWishlistQuantitySelector } from "@/store/wishlist/selectors";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

const WishlistHeader = () => {
  const totalQuantity = useAppSelector(getWishlistQuantitySelector);

  return (
    <Link href={Routes.WISHLIST} className="relative">
      <Heart className="icon-nav" />
      <AnimatePresence>
        {totalQuantity > 0 && (
          <motion.span
            key={totalQuantity}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 0.8, 1.1, 1.7, 1] }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="absolute -top-4 left-1/2 -translate-x-1/2 size-4.5 rounded-full element-center bg-primary text-black text-[12px]"
          >
            {totalQuantity}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
};

export default WishlistHeader;
