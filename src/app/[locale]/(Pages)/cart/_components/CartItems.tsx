import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TCartItem } from "@/lib/types";
import { removeCartItem } from "@/store/cart/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toast } from "sonner";
const CartItems = ({ cart }: { cart: TCartItem[] }) => {
  const t = useTranslations("shared.productProps");
  const tMessages = useTranslations("shared.messages");
  const dispatch = useAppDispatch();

  const removeCartItemHandler = (item: TCartItem) => {
    dispatch(
      removeCartItem({
        productId: item.productId,
        variantId: item.variantId,
      }),
    );
    toast.success(tMessages("removedFromCart"));
  };

  return (
    <div className="lg:col-span-2">
      <div className=" border border-primary border-dashed rounded-2xl bg-card flex-1 divide-y divide-dashed divide-primary">
        {cart.map((item) => (
          <div
            key={`${item.productId}-${item.variantId}`}
            className="flex gap-4 justify-between py-4 px-2 md:px-4"
          >
            <Link
              href={`${Routes.SHOP}/${item.slug}`}
              className="relative border border-primary border-dashed rounded-lg w-36 h-40 overflow-hidden"
            >
              <Image
                src={item.image}
                alt="Product Image"
                fill
                className="rounded-lg object-cover p-1 md:p-2"
              />
            </Link>
            <div className="flex flex-col justify-between gap-4 flex-1">
              <div className="flex flex-col gap-2">
                {/* title */}
                <h3 className="h6 line-clamp-1">{item.title}</h3>
                {/* category  */}
                <div className="text-muted text-sm">
                  {item.categories?.join(", ")}
                </div>
                {/* size if exists  */}
                {item.sizeLabel && (
                  <span className="text-muted text-sm">
                    {item.sizeLabel} {t("sizeUnit")}
                  </span>
                )}
                {/* price  */}
                <div className="flex gap-2">
                  <span>
                    {item.discount ? item.price - item.discount : item.price}
                  </span>
                  {item.discount && (
                    <del className="text-muted line-through">{item.price}</del>
                  )}
                </div>
              </div>
              {/* actions  */}
              <div className="flex gap-6 items-center justify-between">
                <BtnAddCartItem product={item} page="cart" />
                <button>
                  <Trash2
                    className="text-destructive size-5"
                    onClick={() => removeCartItemHandler(item)}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartItems;
