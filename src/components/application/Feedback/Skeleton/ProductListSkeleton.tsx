import { cn } from "@/lib/utils";

const ProductSkeleton = () => {
  return (
    <div className="bg-muted/50 rounded-2xl overflow-hidden animate-pulse border border-transparent h-104">
      <div className="h-70 w-full bg-muted" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-5/6 bg-muted rounded-full" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3 w-3 bg-muted rounded-full" />
          ))}
        </div>

        <div className="h-4 w-3/4 bg-muted rounded-md" />

        <div className="flex justify-between items-center pt-2">
          <div className="space-y-1">
            <div className="h-4 w-12 bg-muted rounded-md" />
            <div className="h-3 w-8 bg-muted rounded-md" />
          </div>
          <div className="size-10 bg-muted rounded-full" />
        </div>
      </div>
    </div>
  );
};

const ProductListSkeleton = ({
  itemsCount = 6,
  className,
}: {
  itemsCount?: number;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {[...Array(itemsCount)].map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
};

export default ProductListSkeleton;
