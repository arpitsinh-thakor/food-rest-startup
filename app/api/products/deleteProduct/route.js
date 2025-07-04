import dbConnect from "@/lib/mongoose";
import Product from "@/models/Product";
import { NextResponse } from "next/server";


export async function DELETE(req) {
    try {
        const { productId } = await req.json();
        if (!productId) {return NextResponse.json({ error: "Product ID is required." }, { status: 400 });}
    
        await dbConnect();
    
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if (!deletedProduct) {return NextResponse.json({ error: "Product not found." }, { status: 404 });}
    
        return NextResponse.json({ message: "Product deleted successfully",
            productId: deletedProduct._id,
            productName: deletedProduct.productName,
         }, { status: 200 });
    } catch (error) {
        console.error("Error deleting product:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}