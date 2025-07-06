import dbConnect from "@/lib/mongoose";
import Seller from "@/models/Seller";
import { NextResponse } from "next/server";


export async function GET(req) {
    try {
        // Connect to the database
        await dbConnect();

        // Fetch all sellers
        const verifiedSellers = await Seller.find({ isVerified: true });
        const unverifiedSellers = await Seller.find({ isVerified: false });

        return NextResponse.json({
            verified: verifiedSellers,
            unverified: unverifiedSellers,
        }, { status: 200 });
    } catch (error) {
        console.error("Error fetching sellers:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}