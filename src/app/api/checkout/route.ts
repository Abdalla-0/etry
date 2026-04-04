import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { cartItems, orderId } = await req.json();

    const origin = req.headers.get("origin");

    // تجهيز المنتجات بالشكل اللي سترايب بيفهمه
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const line_items = cartItems.map((item: any) => ({
      price_data: {
        currency: "egp",
        product_data: {
          name: item.title,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    // إنشاء جلسة الدفع
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      // الروابط اللي هيرجع ليها بعد الدفع
      success_url: `${origin}/checkout/success?orderId=${orderId}`,
      cancel_url: `${origin}/checkout/cancel`,
      metadata: {
        orderId, // مهم جداً عشان نربط الدفع بالأوردر في الداتابيز لاحقاً
        userId: session.user.id,
      },
    });

    return NextResponse.json({ url: stripeSession.url });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("STRIPE_ERROR", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
