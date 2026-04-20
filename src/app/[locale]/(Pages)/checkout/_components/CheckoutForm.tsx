"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import RadioGroupComponent from "@/components/shared/FormComponents/RadioGroupComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useRouter } from "@/i18n/navigation";
import { TCartItem } from "@/lib/types";
import { actionCreateOrder } from "@/server/order";
import { ClearCart } from "@/store/cart/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import { checkoutSchema, TCheckoutSchema } from "@/validation/checkout";
import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, CreditCard } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const CheckoutForm = ({ cartItems }: { cartItems: TCartItem[] }) => {
  const t = useTranslations("checkoutPage");
  const tForms = useTranslations("forms");
  const tActions = useTranslations("shared.actions");
  const [isPending, startTransition] = useTransition();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const form = useForm<TCheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      phone: "",
      paymentMethod: "CASH",
    },
  });

  const methods = [
    { id: "CASH", label: t("cashOnDelivery"), icon: <Banknote size={20} /> },
    { id: "CARD", label: t("creditCard"), icon: <CreditCard size={20} /> },
  ];

  const onSubmit = async (values: TCheckoutSchema) => {
    const cartData = cartItems.map((item) => ({
      productId: item.productId,
      variantId: item.variantId || null,
      quantity: item.quantity,
    }));
    startTransition(async () => {
      const result = await actionCreateOrder(values, cartData);

      if (result.success) {
        if (values.paymentMethod === "CASH") {
          dispatch(ClearCart());
          toast.success(t("checkoutPage.messages.success"));
          form.reset();
          router.push(`/checkout/success?orderId=${result.orderId}`);
        } else {
          if (result.url) {
            window.location.href = result.url;
          } else {
            toast.error(t("checkoutPage.messages.error"));
          }
        }
      } else {
        toast.error(t(result.message || "shared.messages.error"));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="lg:col-span-2">
        {/* Contact Information */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h3 className="h5">{t("contactInfo")}</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <InputComponent
                control={form.control}
                name="firstName"
                label={tForms("labels.firstName")}
              />
              <InputComponent
                control={form.control}
                name="lastName"
                label={tForms("labels.lastName")}
              />
              <InputComponent
                control={form.control}
                name="phone"
                label={tForms("labels.phone")}
                type="tel"
              />
            </div>
          </section>
          <hr className="border-dashed border-muted/50" />
          {/* Billing Address */}
          <section className="space-y-4">
            <h3 className="h5">{t("shippingAddress")}</h3>

            <InputComponent
              control={form.control}
              name="address"
              label={tForms("labels.address")}
            />
            <div className="grid md:grid-cols-3 gap-4">
              <InputComponent
                control={form.control}
                name="city"
                label={tForms("labels.city")}
              />
              <InputComponent
                control={form.control}
                name="state"
                label={tForms("labels.state")}
              />
              <InputComponent
                control={form.control}
                name="zipCode"
                label={tForms("labels.zipCode")}
              />
            </div>
          </section>
          <hr className="border-dashed border-muted/50" />
          {/* Payment Methods */}
          <section className="space-y-4">
            <h3 className="h5">{t("paymentMethods")}</h3>
            <RadioGroupComponent
              control={form.control}
              name="paymentMethod"
              options={methods}
              labelClassName="py-3"
            />
          </section>
          {/* Actions Buttons */}
          <div className="flex gap-4">
            <Button type="submit" disabled={isPending} className="flex-1">
              {tActions("placeOrder")}
            </Button>
            <Button
              variant={"outline"}
              type="button"
              disabled={isPending}
              className="flex-1"
              onClick={() => form.reset()}
            >
              {tActions("cancel")}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CheckoutForm;
