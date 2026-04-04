/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import ProductListSkeleton from "@/components/application/Feedback/Skeleton/ProductListSkeleton";
import ProductGridList from "@/components/application/Product/ProductGridList";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TProduct } from "@/lib/types";
import { actionGetWishlistProducts } from "@/server/wishlist/get";
import { useAppSelector } from "@/store/hooks";
import { useEffect, useState } from "react";

type Props = {
  locale: string;
  pageNumber: number;
};

const WishlistProducts = ({ locale, pageNumber }: Props) => {
  const { items } = useAppSelector((state) => state.wishlist);
  const [products, setProducts] = useState<TProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const LIMIT = 4;

  const productIds = Object.keys(items);

  const totalPages = Math.ceil(productIds.length / LIMIT);

  const startIndex = (pageNumber - 1) * LIMIT;
  const endIndex = startIndex + LIMIT;
  const idsToShow = productIds.slice(startIndex, endIndex);

  useEffect(() => {
    const fetchWishlist = async () => {
      if (productIds.length === 0) {
        setProducts([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      const data = await actionGetWishlistProducts(locale, idsToShow);
      setProducts(data);
      setIsLoading(false);
    };

    fetchWishlist();
  }, [items, locale, pageNumber]);

  if (isLoading) {
    return (
      <ProductListSkeleton
        itemsCount={LIMIT}
        className="lg:grid-cols-3 xl:grid-cols-4"
      />
    );
  }

  return (
    <>
      {products && products.length > 0 ? (
        <ProductGridList
          items={products}
          pagination={{
            totalPages: totalPages,
            currentPage: pageNumber,
            route: Routes.WISHLIST,
          }}
        />
      ) : (
        <div className="text-center py-10 col-span-full">
          <LottieHandler
            type="empty"
            title={"Your wishlist is empty"}
            description="No products found in this page."
            actionText="Discover Products"
          />
          <Button asChild variant="link">
            <Link href={Routes.ROOT} className="underline">
              Back to Home
            </Link>
          </Button>
        </div>
      )}
    </>
  );
};

export default WishlistProducts;
