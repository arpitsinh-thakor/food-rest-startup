import dbConnect from "@/lib/mongoose";
import Seller from "@/models/Seller";
import { NextResponse } from "next/server";


export async function POST(request) {
    try {
        const { userId } = await request.json();
    
        if (!userId) {
            return NextResponse.json(
                { error: "User ID is required" },
                {
                    status: 400,
                    headers: { "Content-Type": "application/json" },
                }
            );
        }
    
        dbConnect();

        const seller = await Seller.findById(userId)
        if (!seller) {
            return NextResponse.json(
                { isVerified: false },
                {
                    status: 200,
                    headers: { "Content-Type": "application/json" },
                }
            );
        }

        const isVerified = seller.isVerified || false; 

        return NextResponse.json(
            { isVerified},
            {
                status: 200,
                headers: { "Content-Type": "application/json" },
            }
        );



    } catch (error) {
        console.error("Error checking verification:", error);
        return new Response(
        JSON.stringify({ error: "Internal Server Error" }),
        {
            status: 500,
            headers: { "Content-Type": "application/json" },
        }
        );
    }
}