import { formatCurrency } from "@/lib/utils";

type Props = {
  productPrice: number;
  productDiscount?: number | null;
};
const ProductPrice = ({ productPrice, productDiscount }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <span className="font-bold flex items-center gap-1">
        {formatCurrency(
          productDiscount
            ? Math.max(productPrice - productDiscount, 0)
            : productPrice,
        )}
      </span>
      {productDiscount && productDiscount > 0 ? (
        <del className="text-muted line-through">
          {formatCurrency(productPrice)}
        </del>
      ) : null}
    </div>
  );
};

export default ProductPrice;
