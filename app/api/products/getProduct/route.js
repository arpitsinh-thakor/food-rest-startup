import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("GET_ALL_PRODUCTS");

export async function GET(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(request, 15, ip);

    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const product = await Product.findById(id, {
      _id: 1,
      userId: 1,
      productName: 1,
      productImages: 1,
      category: 1,
      quantity: 1,
      price: 1,
      weight: 1,
      selfLife: 1,
      isNewProduct: 1,
      discountPercentage: 1,
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const productObj = product.toObject();
    productObj.id = productObj._id;
    delete productObj._id;

    return NextResponse.json(
      { message: "Product retrieved successfully", product: productObj },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error retrieving product:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
