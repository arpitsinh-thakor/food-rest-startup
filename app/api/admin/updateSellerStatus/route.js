import dbConnect from "@/lib/mongoose";
import Seller from "@/models/Seller";
import { NextResponse } from "next/server";


export async function PUT(req) {
    try {
        const { sellerId, status } = await req.json();

        if (!sellerId || typeof status !== 'boolean') {
            return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
        }

        await dbConnect();

        const seller = await Seller.findById(sellerId);
        if (!seller) {
            return NextResponse.json({ error: "Seller not found" }, { status: 404 });
        }

        // Update the seller's verification status
        seller.isVerified = status;
        await seller.save();

        return NextResponse.json({ message: `"Seller status updated successfully to ${status}"` }, { status: 200 });
    } catch (error) {
        console.error("Error updating seller status:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}