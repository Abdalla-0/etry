import PaginationComponent from "@/components/shared/PaginationComponent";
import { TProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";

type Props = {
  items: TProduct[];
  className?: string;
  pagination?: {
    totalPages: number;
    currentPage: number;
    route: string;
  };
};

const ProductGridList = ({ items, className, pagination }: Props) => {
  return (
    <>
      <div
        className={cn(
          "grid gap-6",
          "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
          className,
        )}
      >
        {items &&
          items.length > 0 &&
          items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <PaginationComponent
          pagesCount={Array.from(
            { length: pagination.totalPages },
            (_, i) => i + 1,
          )}
          pageNumber={pagination.currentPage}
          route={pagination.route}
        />
      )}
    </>
  );
};

export default ProductGridList;
