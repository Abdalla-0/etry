import PaginationComponent from "@/components/shared/PaginationComponent";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { IProductFilterOptions, TProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import { actionGetProducts } from "@/server/produscts/get";
import { getLocale } from "next-intl/server";
import ProductCard from "./ProductCard";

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
          <div className="text-center py-10 col-span-full">
            <p>No products found in this page.</p>
            <Button asChild variant={"link"}>
              <Link href={Routes.SHOP} className="underline">
                Back to first page
              </Link>
            </Button>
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
