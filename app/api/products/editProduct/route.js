import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("PRODUCT_EDIT");


export async function PUT(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = await limiter.checkNext(req, 6, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    const formData = await req.formData();
    const productId = formData.get("_id");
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

    if (
      !productId ||
      !userId ||
      !productName ||
      !description ||
      !productImages ||
      !category ||
      quantity === undefined ||
      price === undefined ||
      !weight ||
      selfLife === undefined
    ) {
      return NextResponse.json(
        {
          error: "All fields are required.",
          productId,
          userId,
          productName,
          description,
          productImages,
          category,
          quantity,
          price,
          weight,
          selfLife,
          discountPercentage,
          isNewProduct,
        },
        { status: 400 }
      );
    }

    await dbConnect();

    // Find the product by ID and update it
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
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
        isNewProduct: isNewProduct || false,
      },
      { new: true } // Return the updated document
    );

    if (!updatedProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Product updated successfully", product: updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
