import dbConnect from "@/lib/mongoose";
import Order from "@/models/Order";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("createOrder");

export async function GET(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = await limiter.checkNext(request, 20, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    await dbConnect();
    const orders = await Order.find({ email }).sort({ orderDate: -1 });

    if (!orders || orders.length === 0) {
      return NextResponse.json({ orders: [] }, { status: 200 });
    }

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
