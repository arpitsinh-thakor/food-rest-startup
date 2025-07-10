import Seller from "@/models/Seller";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import jwt from "jsonwebtoken";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("SELLER_LOGIN");

function validateFields(firstName, lastName, email, password, confirmPassword) {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }
    if (firstName.length < 3 || lastName.length < 3) {
        return NextResponse.json({ message: "First name and last name must be at least 3 characters long." }, { status: 400 });
      }
    if (password !== confirmPassword) {
        return NextResponse.json({ message: "Passwords do not match." }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return NextResponse.json({ message: "Invalid email format." }, { status: 400 });
    }
    const strongPasswordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!strongPasswordRegex.test(password)) {
        return NextResponse.json(
            { message: "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character." },
            { status: 400 }
        );
    }
    return null; 
}

export async function POST(req) {
    try {
        const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
            const headers = limiter.checkNext(req, 5, ip);
            if (!headers) {
              return NextResponse.json(
                { error: "Rate limit exceeded" },
                { status: 429 }
              );
            }
        const { firstName, lastName, email, password, confirmPassword } = await req.json();
    
        if (!firstName || !lastName || !email || !password || !confirmPassword || password !== confirmPassword) {
        throw new Error("All fields are required and passwords must match.");
        }

        const validate = validateFields(firstName, lastName, email, password, confirmPassword);
        if (validate) return validate;
    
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
        isSeller: true, 
        isVerified: false, 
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