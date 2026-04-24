"use server";

import prisma from "@/lib/prisma";
import { checkoutSchema, TCheckoutSchema } from "@/validation/checkout";
import { revalidatePath } from "next/cache";
import { requireUser } from "../server-utils";
import { Routes } from "@/constants/enums";
import { AuthRequired } from "@/lib/utils";

export async function actionCreateOrder(
  checkoutData: TCheckoutSchema,
  cartData: {
    productId: string;
    variantId: string | null;
    quantity: number | undefined;
  }[],
) {
  try {
    const user = await requireUser();

    const validatedData = checkoutSchema.parse(checkoutData);
    // 1. Retrieve complete data (products and their variants)
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: cartData.map((i) => i.productId) } },
      include: { variants: true },
    });

    let subTotal = 0; // إجمالي السعر بعد الخصم
    const deliveryFee = 100;
    let totalDiscount = 0;
    const outOfStockItems: string[] = [];
    const notFoundItems: string[] = [];
    // 2. Preparing Order Items data and calculating the price
    const orderItemsData = cartData.map((item) => {
      const product = dbProducts.find((p) => p.id === item.productId);
      if (!product) {
        notFoundItems.push(`Unknown Product (ID: ${item.productId})`);
        return null;
      }

      const originalPrice = product.price;
      const discountPerUnit = product.discount || 0;
      const priceAfterDiscount = originalPrice - discountPerUnit;

      let finalPricePerUnit = priceAfterDiscount;
      let currentStock = product.stock;
      let variantLabel = null;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant) throw new Error("Selected Size not found");

        const variantBasePrice = variant.price || originalPrice;
        finalPricePerUnit = variantBasePrice - discountPerUnit;
        currentStock = variant.stock;
        variantLabel = variant.sizeLabel || variant.size;
      }

      if (currentStock < (item.quantity || 1)) {
        outOfStockItems.push(
          product.name + (variantLabel ? ` (${variantLabel})` : ""),
        );
        return null;
      }

      subTotal += finalPricePerUnit * (item.quantity || 1);
      totalDiscount += discountPerUnit * (item.quantity || 1);

      return {
        productId: item.productId,
        variantId: item.variantId || null,
        quantity: item.quantity,
        priceAtPurchase: finalPricePerUnit,
        productName: product.name,
        productImage: product.image,
        variantLabel: variantLabel,
      };
    });
    const finalAmountToPay = subTotal - totalDiscount + deliveryFee;

    if (notFoundItems.length > 0) {
      return {
        success: false,
        message: `Sorry, item(s) are no longer available: ${notFoundItems.join(", ")}`,
      };
    }

    if (outOfStockItems.length > 0) {
      return {
        success: false,
        message: `Sorry, item(s) just ran out of stock: ${outOfStockItems.join(", ")}`,
      };
    }

    const finalOrderItems = orderItemsData.filter(
      (item): item is NonNullable<typeof item> => item !== null,
    );

    // 3. بدابة الترانزاكشن (يا الكل يتسجل يا مفيش حاجة تتسجل)
    const newOrder = await prisma.$transaction(async (tx) => {
      // 1. إنشاء الأوردر الأساسي
      const order = await tx.order.create({
        data: {
          userId: user.id,
          userEmail: user.email!,
          phone: validatedData.phone,
          street: validatedData.address,
          city: validatedData.city,
          country: validatedData.state,
          postalCode: validatedData.zipCode,
          subTotal: subTotal,
          discount: totalDiscount,
          deliveryFee: deliveryFee,
          totalPrice: finalAmountToPay,
          status: "PENDING",
          products: {
            create: finalOrderItems.map((item) => ({
              quantity: item.quantity as number,
              priceAtPurchase: item.priceAtPurchase,
              productName: item.productName,
              productImage: item.productImage,
              variantLabel: item.variantLabel,
              product: { connect: { id: item.productId } },
              ...(item.variantId && {
                variant: { connect: { id: item.variantId } },
              }),
            })),
          },
        },
      });

      // 2. تحديث المخزن لكل قطعة
      for (const item of cartData) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });
        }
      }

      return order;
    });
    if (validatedData.paymentMethod === "CARD") {
      return {
        success: true,
        orderId: newOrder.id,
        url: `/api/checkout?orderId=${newOrder.id}`,
      };
    }
    // 4. تحديث الكاش وإرجاع النجاح
    revalidatePath(Routes.PROFILE_ORDERS);
    return {
      success: true,
      message: "checkoutPage.messages.success",
      orderId: newOrder.id,
    };
  } catch (error) {
    console.error("Order Action Error:", error);
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    return { success: false, message: "shared.messages.error" };
  }
}
