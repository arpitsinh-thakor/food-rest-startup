import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("GET_ALL_PRODUCTS");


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

    const all = searchParams.get("all") === "true"; // if ?all=true
    const limit = parseInt(searchParams.get("limit")) || 10;
    const offset = parseInt(searchParams.get("offset")) || 0;

    await dbConnect();

    let query = Product.find({ isAvailable: true }, {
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
    }).sort({ createdAt: -1 });

    // Apply pagination only if not fetching all
    if (!all) {
      query = query.skip(offset).limit(limit);
    }

    const rawProducts = await query;

    const products = rawProducts.map((product) => {
      const obj = product.toObject();
      obj.id = obj._id.toString();
      return obj;
    });

    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: "No products found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Products retrieved successfully",
        products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error retrieving products:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
