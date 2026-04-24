import { BASE_URL } from "@/constants/variables";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(req: NextRequest) {
  // 1. الحصول على الـ ID من الـ URL
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");

  if (!orderId)
    return NextResponse.json({ error: "Missing Order ID" }, { status: 400 });

  try {
    // 2. جلب الأوردر ومنتجاته من الداتابيز (أضمن من الكلاينت)
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { products: true }, // تأكد إن اسم العلاقة عندك صح في الـ Schema
    });

    if (!order)
      return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // 3. تحضير بيانات Stripe
    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
      order.products.map((item) => {
        const images = item.productImage ? [item.productImage] : [];
        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: item.productName,
              images: images as string[], // عمل Type Assertion هنا لإقناع TypeScript
            },
            unit_amount: Math.round(item.priceAtPurchase * 100),
          },
          quantity: item.quantity,
        };
      });

    // 4. إنشاء جلسة الدفع



    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${BASE_URL}/checkout/success?orderId=${orderId}`,
      cancel_url: `${BASE_URL}/checkout/cancel`,
      metadata: { orderId },
    });

    // 5. التوجيه (Redirect) المباشر لصفحة سترايب
    return NextResponse.redirect(session.url!);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
