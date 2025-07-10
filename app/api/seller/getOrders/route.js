import dbConnect from "@/lib/mongoose";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("SELLER_DATA");

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(request, 18, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }
    const { sellerId } = await request.json();

    if (!sellerId) {
      return NextResponse.json(
        { error: "Seller ID is required" },
        { status: 400 }
      );
    }

    await dbConnect();

    // 1. Get all product IDs from this seller
    const sellerProducts = await Product.find({ userId: sellerId }, "_id");
    const sellerProductIds = sellerProducts.map((p) => p._id.toString());

    if (!sellerProductIds.length) {
      return NextResponse.json({ orders: [] }, { status: 200 });
    }

    // 2. Fetch orders that contain any of those product IDs
    const allOrders = await Order.find({
      "items.productId": { $in: sellerProductIds },
    }).sort({ createdAt: -1 });

    // 3. Filter out only the seller’s items per order
    const filteredOrders = allOrders
      .map((order) => {
        const sellerItems = order.items.filter((item) =>
          sellerProductIds.includes(item.productId.toString())
        );

        return {
          ...order.toObject(),
          items: sellerItems,
        };
      })
      .filter((order) => order.items.length > 0); // Ensure non-empty item arrays

    return NextResponse.json({ orders: filteredOrders }, { status: 200 });
  } catch (error) {
    console.error("Error fetching seller orders:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
