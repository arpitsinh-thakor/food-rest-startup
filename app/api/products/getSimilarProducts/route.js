import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";


export async function GET(request ) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    if (!category) {return NextResponse.json({ error: "Category is required" }, { status: 400 });}

    try {
        await dbConnect();

        const similarProducts = await Product.find(
            { category, isAvailable: true },
            {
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
            }
        ).sort({ createdAt: -1 }).limit(4);

        if (!similarProducts || similarProducts.length === 0) {
            return NextResponse.json(
                { error: "No similar products found" },
                { status: 404 }
            );
        }

        const products = similarProducts.map((product) => {
            const obj = product.toObject();
            obj.id = obj._id;
            delete obj._id;
            return obj;
        });

        return NextResponse.json(
            { message: "Similar products retrieved successfully", products },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error retrieving similar products:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}