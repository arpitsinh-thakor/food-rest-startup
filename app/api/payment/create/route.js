import razorpayInstance from "@/lib/payment";
import Payment from "@/models/Payment";
import limiter from "@/lib/rateLimiter";

export async function POST(req) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(request, 5, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    const { orderId, userId, amount, notes } = await req.json();

    if (!orderId || !userId || !amount) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    const razorpayOrder = await razorpayInstance.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `order_${orderId}`,
      notes: notes || {},
    });

    if (!razorpayOrder || !razorpayOrder.id) {
      return new Response(
        JSON.stringify({ error: "Failed to create Razorpay order" }),
        { status: 500 }
      );
    }

    const newPayment = new Payment({
      orderId: orderId,
      userId: userId,
      razorpayOrderId: razorpayOrder.id,
      amount: amount,
      currency: "INR",
      status: "created",
      notes: notes || {},
    });

    await newPayment.save();

    return new Response(
      JSON.stringify({
        success: true,
        order: razorpayOrder,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error creating payment:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}
