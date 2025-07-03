import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import jwt from "jsonwebtoken";

function validateFields(firstName, lastName, email, password, confirmPassword) {
  if (!firstName || !lastName || !email || !password || !confirmPassword
        || password !== confirmPassword) {
        throw new Error("All fields are required and passwords must match.");
    }

    //check correctness of all fields
}


export async function POST(req) {
  try{
    const {firstName, lastName, email, password, confirmPassword} = await req.json();

    validateFields(firstName, lastName, email, password, confirmPassword);

    await dbConnect();

    const userExists = await User.findOne({ email });
    if (userExists) {return NextResponse.json({ error: "User already exists" }, { status: 400 });}

    const hasshedPassword = await bcrypt.hash(password, 10);
    if (!hasshedPassword) {return NextResponse.json({ error: "Error hashing password" }, { status: 500 });}

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hasshedPassword,
    });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id, firstName, lastName, email }, process.env.NEXT_PUBLIC_JWT_SECRET, {
      expiresIn: "1d",
    });

    if (!token) {
      return NextResponse.json({ error: "Error generating token" }, { status: 500 });
    }

    console.log("User created successfully:", newUser);
    console.log("Token generated successfully:", token);

    return NextResponse.json(
        {
          message: "User created successfully",
          user: {
            id: newUser._id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
          },
          token: token,
        },
        { status: 201 }
      );

  }
  catch (error) {
        console.error("Error during signup:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
   }

}
