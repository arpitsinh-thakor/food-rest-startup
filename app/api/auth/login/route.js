import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export async function POST(req){
    try{
        const { email, password } = await req.json();
        if (!email || !password) {
            return new NextResponse.json({ error: "Email and password are required" }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({email})
        if (!user) {return  NextResponse.json({ error: "User not found" }, { status: 404 });}

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {return  NextResponse.json({ error: "Invalid password" }, { status: 401 });}

        const token = jwt.sign(
            { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, },
            process.env.NEXT_PUBLIC_JWT_SECRET, 
            { expiresIn: "1d" })
        
        if (!token) {
              return NextResponse.json({ error: "Error generating token" }, { status: 500 });
        }
        
        return NextResponse.json(
            {
                  message: "Login successful",
                  user: {
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                  },
                token: token,
            },
            { status: 201 }
            );
    }
    catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}