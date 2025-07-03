import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";
import { use } from "react";

    

export async function GET(request) {
    try{
        await dbConnect()

        const rawProducts = await Product.find({ isAvailable: true },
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
            )
            .sort({ createdAt: -1 })

        const products = rawProducts.map((product) => {
            const obj = product.toObject(); 
            obj.id = obj._id;               
            delete obj._id;                 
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
                products: products,
            },
            { status: 200 }
        );
    }
    catch (error) {
        console.error("Error retrieving products:", error);
        return  NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}