"use client";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

const WishlistHeader = ({ wishlistCount }: { wishlistCount: number }) => {
  return (
    <Link href={Routes.WISHLIST} className="relative">
      <Heart className="icon-nav" />
      <AnimatePresence>
        {wishlistCount > 0 && (
          <motion.span
            key={wishlistCount}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 0.8, 1.1, 1.7, 1] }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="absolute -top-4 left-1/2 -translate-x-1/2 size-4.5 rounded-full element-center bg-primary text-black text-[12px]"
          >
            {wishlistCount}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
};

export default WishlistHeader;
