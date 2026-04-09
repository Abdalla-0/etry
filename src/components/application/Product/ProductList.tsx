import PaginationComponent from "@/components/shared/PaginationComponent";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { IProductFilterOptions, TProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import { actionGetProducts } from "@/server/produscts/get";
import { getLocale, getTranslations } from "next-intl/server";
import ProductCard from "./ProductCard";
import LottieHandler from "../Feedback/LottieHandler/LottieHandler";

type Props = {
  className?: string;
  options?: IProductFilterOptions;
  paination?: boolean;
  route: string;
  items?: TProduct[];
};

const ProductList = async ({
  className,
  options,
  paination = false,
  route,
  items,
}: Props) => {
  const locale = await getLocale();
  const { products, totalPages } = await actionGetProducts(locale, options);
  const productsToRender = items ?? products;
  const t = await getTranslations("shopPage");
  return (
    <>
      <div
        className={cn(
          "grid gap-5",
          `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`,
          className,
        )}
      >
        {productsToRender && productsToRender.length > 0 ? (
          productsToRender.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="text-center mt-0 col-span-full">
            <LottieHandler
              type="empty"
              title={t("noProducts")}
              titleClassName="text-base mb-1"
              actionText={t("goToShop")}
            />
          </div>
        )}
      </div>
      {paination && totalPages > 1 && (
        <PaginationComponent
          pagesCount={Array.from({ length: totalPages }, (_, i) => i + 1)}
          pageNumber={options?.pageNumber || 1}
          route={route}
        />
      )}
    </>
  );
};

export default ProductList;
