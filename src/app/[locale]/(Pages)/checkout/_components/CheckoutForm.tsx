"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import RadioGroupComponent from "@/components/shared/FormComponents/RadioGroupComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useRouter } from "@/i18n/navigation";
import { TCartItem } from "@/lib/types";
import { createOrderAction } from "@/server/order";
import { ClearCart } from "@/store/cart/cartSlice";
import { getCartFinalTotalSelector } from "@/store/cart/selectors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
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
  const cartFinalTotal = useAppSelector(getCartFinalTotalSelector);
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
    startTransition(async () => {
      const result = await createOrderAction(values, cartItems, cartFinalTotal);

      if (result.success) {
        if (values.paymentMethod === "CASH") {
          dispatch(ClearCart());
          toast.success("تم استلام طلبك بنجاح");
          form.reset();
          router.push(`/checkout/success?orderId=${result.orderId}`);
          return;
        }

        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartItems,
            orderId: result.orderId,
          }),
        });

        const { url, error } = await response.json();

        if (url) {
          window.location.href = url;
        } else {
          toast.error(error || "فشل بدء عملية الدفع");
        }
      } else {
        toast.error("حدث خطأ أثناء إتمام الطلب");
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
