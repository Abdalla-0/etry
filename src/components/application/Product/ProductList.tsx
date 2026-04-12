import PaginationComponent from "@/components/shared/PaginationComponent";
import { IProductFilterOptions, TProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import { actionGetProducts } from "@/server/produscts/get";
import { getLocale, getTranslations } from "next-intl/server";
import LottieHandler from "../Feedback/LottieHandler/LottieHandler";
import ProductCard from "./ProductCard";

type Props = {
  className?: string;
  filters?: IProductFilterOptions;
  paination?: boolean;
  route: string;
  items?: TProduct[];
};

const ProductList = async ({
  className,
  filters,
  paination = false,
  route,
  items,
}: Props) => {
  const locale = await getLocale();
  const { products, totalPages } = await actionGetProducts(locale, filters);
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
      {paination && totalPages && totalPages > 1 && (
        <PaginationComponent
          pagesCount={Array.from({ length: totalPages }, (_, i) => i + 1)}
          pageNumber={filters?.pageNumber || 1}
          route={route}
        />
      )}
    </>
  );
};

export default ProductList;
