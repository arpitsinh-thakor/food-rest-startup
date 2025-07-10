import Order from "@/models/Order";
import Payment from "@/models/Payment";
import { NextResponse } from "next/server";
import limiter from "@/lib/rateLimiter";

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(request, 5, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      await request.json();
    if (
      !orderId ||
      !razorpayOrderId ||
      !razorpayPaymentId ||
      !razorpaySignature
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const payment = await Payment.findOneAndUpdate(
      { orderId: orderId, razorpayOrderId: razorpayOrderId },
      {
        razorpayPaymentId: razorpayPaymentId,
        razorpaySignature: razorpaySignature,
        status: "paid",
        updatedAt: new Date(),
      },
      { new: true }
    );
    if (!payment) {
      return NextResponse.json(
        { error: "Payment not found or already verified" },
        { status: 404 }
      );
    }

    //also make Order status as paid
    const order = await Order.findByIdAndUpdate(
      orderId,
      { paymentStatus: "Completed", updatedAt: new Date() },
      { new: true }
    );
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Payment verified successfully",
        payment,
        order,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
