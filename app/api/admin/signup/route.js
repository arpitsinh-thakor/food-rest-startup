import dbConnect from "@/lib/mongoose";
import Admin from "@/models/Admin";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export async function POST(req) {
    try {
        const { firstName, lastName, email, password } = await req.json();
    
        if (!firstName || !lastName || !email || !password) {
        return  NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }
    
        // Connect to the database
        await dbConnect();
    
        // Check if user already exists
        const userExists = await Admin.findOne({ email });
        if (userExists) {
        return  NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
    
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        if (!hashedPassword) {
        return  NextResponse.json({ error: "Error hashing password" }, { status: 500 });
        }
    
        // Create a new user
        const newUser = new Admin({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        });
        
        await newUser.save();
    
        // Generate a token
        const token = jwt.sign(
        { id: newUser._id, firstName, lastName, email },
        process.env.NEXT_PUBLIC_JWT_SECRET,
        { expiresIn: "1d" }
        );
    
        if (!token) {
        return  NextResponse.json({ error: "Error generating token" }, { status: 500 });
        }
    
        return  NextResponse.json(
        {
            message: "User created successfully",
            user: {
            id: newUser._id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            },
            token,
        },
        { status: 201 }
        );
    } catch (error) {
        console.error("Error during signup:", error);
        return   NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
    }