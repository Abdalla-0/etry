/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import ProductListSkeleton from "@/components/application/Feedback/Skeleton/ProductListSkeleton";
import ProductGridList from "@/components/application/Product/ProductGridList";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { TProduct } from "@/lib/types";
import { actionGetWishlistProducts } from "@/server/wishlist/get";
import { useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Props = {
  locale: string;
  pageNumber: number;
};

const WishlistContent = ({ locale, pageNumber }: Props) => {
  // data from store
  const { items } = useAppSelector((state) => state.wishlist);
  const [products, setProducts] = useState<TProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  //pagination
  const LIMIT = 4;
  const productIds = Object.keys(items);
  const totalPages = Math.ceil(productIds.length / LIMIT);
  const startIndex = (pageNumber - 1) * LIMIT;
  const endIndex = startIndex + LIMIT;
  const idsToShow = productIds.slice(startIndex, endIndex);

  //translations
  const t = useTranslations("wishlistPage");
  const tShared = useTranslations("shared");

  //fetch wishlist items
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

  return (
    <>
      {productIds.length > 0 ? (
        <div className="grid gap-6">
          <SectionHeader
            tag="h1"
            title={t("title")}
            containerClassName="mx-auto text-center"
          />
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={tShared("pages.home")}
            pageCurrent={tShared("pages.wishlist")}
          />

          {isLoading ? (
            <ProductListSkeleton
              itemsCount={LIMIT}
              className="lg:grid-cols-3 xl:grid-cols-4"
            />
          ) : (
            <ProductGridList
              items={products}
              pagination={{
                totalPages: totalPages,
                currentPage: pageNumber,
                route: Routes.WISHLIST,
              }}
            />
          )}
        </div>
      ) : (
        !isLoading && (
          <LottieHandler
            type="empty"
            title={t("emptyTitle")}
            description={t("emptyDescription")}
            actionText={t("callToAction")}
          />
        )
      )}
    </>
  );
};

export default WishlistContent;
