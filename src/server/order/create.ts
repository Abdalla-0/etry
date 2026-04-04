"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/auth"; // افترضت إنك بتستخدم NextAuth
import { checkoutSchema } from "@/validation/checkout";
import { TCartItem } from "@/lib/types";
import { revalidatePath } from "next/cache";
import { ProductSizes } from "@/generated/prisma/enums";

export async function createOrderAction(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formData: any,
  cartItems: TCartItem[],
  totalAmount: number,
) {
  try {
    // 1. التأكد من تسجيل الدخول وجلب بيانات المستخدم من السيرفر (أمان)
    const session = await auth();
    if (!session?.user?.id || !session?.user?.email) {
      return { success: false, message: "يجب تسجيل الدخول أولاً لإتمام الطلب" };
    }

    // 2. عمل Parse للبيانات القادمة من الفورم (العنوان والتليفون)
    const validatedData = checkoutSchema.parse(formData);

    // 3. بدابة الترانزاكشن (يا الكل يتسجل يا مفيش حاجة تتسجل)
    const newOrder = await prisma.$transaction(async (tx) => {
      // أ- إنشاء الطلب (Order)
      const order = await tx.order.create({
        data: {
          userId: session.user.id,
          userEmail: session.user.email as string,
          phone: validatedData.phone,
          country: validatedData.state, 
          city: validatedData.city,
          street: validatedData.address,
          postalCode: validatedData.zipCode,


          subTotal: totalAmount, 
          deliveryFee: 0, 
          totalPrice: totalAmount,
          discount: 0,


          products: {
            create: cartItems.map((item) => ({
              quantity: item.quantity!,
              priceAtPurchase: item.price,
              productName: item.title,
              productImage: item.image,
              ...((item.sizeLabel as ProductSizes) && {
                variantLabel: item.sizeLabel as ProductSizes,
              }),

              ...(item.variantId && {
                variant: {
                  connect: { id: item.variantId },
                },
              }),

              product: {
                connect: { id: item.productId },
              },
            })),
          },
        },
      });

      // Stock Update
      // for (const item of cartItems) {
      //   await tx.product.update({
      //     where: { id: item.productId },
      //     data: {
      //       // ملاحظة: لو عندك Stock على مستوى الـ Variant لازم تحدث الـ Variant
      //       stock: {
      //         decrement: item.quantity,
      //       },
      //     },
      //   });
      // }

      return order;
    });

    // 4. تحديث الكاش وإرجاع النجاح
    revalidatePath("/admin/orders");
    return { success: true, orderId: newOrder.id };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Order Action Error:", error);
    return {
      success: false,
      message: error?.message || "حدث خطأ غير متوقع أثناء معالجة الطلب",
    };
  }
}
