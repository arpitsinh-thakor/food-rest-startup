import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("GET_ALL_PRODUCTS");

export async function PATCH(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(req, 30, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }
    const { productId, isAvailable } = await req.json();
    if (!productId) {
      return NextResponse.json(
        { error: "Product ID is required." },
        { status: 400 }
      );
    }

    await dbConnect();

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { isAvailable },
      { new: true }
    );

    if (!updatedProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Product availability updated successfully.",
        isAvailable: updatedProduct.isAvailable,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating product availability:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
