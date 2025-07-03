import { selectIsSeller } from "@/app/store/features/userSlice";
import dbConnect from "@/lib/mongoose";
import Seller from "@/models/Seller";
import User from "@/models/User";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request) {
    const authHeader = request.headers.get('Authorization');
    const token = authHeader ? authHeader.split(' ')[1] : null;
    if(!token) {return NextResponse.json({ error: "No token provided" },{ status: 401 });}

    try{
        await dbConnect();
        const decoded = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET);
        if(!decoded) {return NextResponse.json({ error: "Invalid token" }, { status: 401 });}

        if(decoded?.role && decoded?.role === "seller") {
            const seller = await Seller.findById(decoded.id);
            if(!seller) {
                return NextResponse.json({ error: "Seller not found" }, { status: 404 });
            }
            return NextResponse.json({
                valid: true,
                user: {
                    id: seller._id,
                    firstName: seller.firstName,
                    lastName: seller.lastName,
                    email: seller.email,
                    role: "seller",
                }
            }, { status: 200 });
        }else{
            const user = await User.findById(decoded.id);
            if(!user) {return NextResponse.json({ error: "User not found" }, { status: 404 });}
            return NextResponse.json({
                valid: true,
                user: {
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: "user",
                }
            }, { status: 200 });
        }
    }
    catch (error) {
        console.error("Validation error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}