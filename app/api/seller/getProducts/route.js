import Product from "@/models/Product";
import dbConnect from "@/lib/mongoose";
import { NextResponse } from "next/server";



export async function POST(req) {
  try {
    const { userId } = await req.json();
    if (!userId) {return NextResponse.json({ error: "User ID is required" }, { status: 400 });}

    await dbConnect();

    const products = await Product.find({ userId }).sort({ createdAt: -1 });

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}   