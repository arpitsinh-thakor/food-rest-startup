import Seller from "@/models/Seller";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import jwt from "jsonwebtoken";

export async function POST(req) {
    try {
        const { firstName, lastName, email, password, confirmPassword } = await req.json();
    
        if (!firstName || !lastName || !email || !password || !confirmPassword || password !== confirmPassword) {
        throw new Error("All fields are required and passwords must match.");
        }
    
        await dbConnect();
    
        const sellerExists = await Seller.findOne({ email });
        if (sellerExists) {
        return NextResponse.json({ error: "Seller already exists" }, { status: 400 });
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
        if (!hashedPassword) {
        return NextResponse.json({ error: "Error hashing password" }, { status: 500 });
        }
    
        const newSeller = new Seller({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        });
        await newSeller.save();
    
        const token = jwt.sign({ id: newSeller._id, firstName, lastName, email, role: 'seller' }, process.env.NEXT_PUBLIC_JWT_SECRET, {
            expiresIn: "1d",
        });
    
        if (!token) {
        return NextResponse.json({ error: "Error generating token" }, { status: 500 });
        }
    
        return NextResponse.json(
        {
            message: "Seller created successfully",
            user: {
                id: newSeller._id,
                firstName: newSeller.firstName,
                lastName: newSeller.lastName,
                email: newSeller.email,
                role: "seller",
            },
            token: token,
        },
        { status: 201 }
        );
    
    } catch (error) {
        console.error("Error during signup:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}