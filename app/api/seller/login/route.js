import dbConnect from "@/lib/mongoose";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Seller from "@/models/Seller";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("SELLER_LOGIN");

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
    const { email, password } = await req.json();
    if (!email || !password) {
      return new NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const seller = await Seller.findOne({ email });
    if (!seller) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    const token = jwt.sign(
      {
        id: seller._id,
        firstName: seller.firstName,
        lastName: seller.lastName,
        email: seller.email,
        role: "seller",
      },
      process.env.NEXT_PUBLIC_JWT_SECRET,
      { expiresIn: "1d" }
    );

    if (!token) {
      return NextResponse.json(
        { error: "Error generating token" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Seller Login successful",
        user: {
          id: seller._id,
          firstName: seller.firstName,
          lastName: seller.lastName,
          email: seller.email,
          role: "seller",
        },
        token: token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
