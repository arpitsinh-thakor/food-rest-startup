import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("SELLER_DATA");

export async function POST(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
        const headers = limiter.checkNext(req, 5, ip);
        if (!headers) {
          return NextResponse.json(
            { error: "Rate limit exceeded" },
            { status: 429 }
          );
        }
    const formData = await req.formData();
    const userId = formData.get("userId");
    const productName = formData.get("productName");
    const description = formData.get("description");
    const category = formData.get("category");
    const quantity = Number(formData.get("quantity"));
    const price = Number(formData.get("price"));
    const weight = Number(formData.get("weight"));
    const selfLife = Number(formData.get("selfLife"));
    const discountPercentage = Number(formData.get("discountPercentage")) || 0; // Default to 0 if not provided
    const isNewProduct = formData.get("isNewProduct") === "true"; //
    const productImages = [];

    for (let i = 0; i < 4; i++) {
        const url = formData.get(`productImages[${i}]`);
        if (url) productImages.push(url.toString());
    }

    if (!userId || !productName || !description || !productImages || !category ||
        quantity === undefined || price === undefined || !weight || selfLife === undefined) {
      return NextResponse.json({ error: "All fields are required.",
        userId, productName, description, productImages, category, quantity, price, weight, selfLife, discountPercent, isNewProduct
       }, { status: 400 });
    }

    await dbConnect();

    const newProduct = new Product({
      userId,
      productName,
      description,
      productImages,
      category,
      quantity,
      price,
      weight,
      selfLife,
      discountPercentage: discountPercentage || 0, 
      isNewProduct: isNewProduct || false 
    });

    await newProduct.save();

    return NextResponse.json({ message: "Product added successfully", product: newProduct }, { status: 201 });
  } catch (error) {
    console.error("Error adding product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}