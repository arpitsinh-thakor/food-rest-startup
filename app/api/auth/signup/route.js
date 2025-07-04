import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import jwt from "jsonwebtoken";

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
    )
  }

  return null; 
}


export async function POST(req) {
  try{
    const {firstName, lastName, email, password, confirmPassword} = await req.json();

    const validate = validateFields(firstName, lastName, email, password, confirmPassword);
    if (validate) return validate;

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

    const token = jwt.sign({ id: newUser._id, firstName, lastName, email, }, process.env.NEXT_PUBLIC_JWT_SECRET, {
      expiresIn: "1d",
    });

    if (!token) {
      return NextResponse.json({ error: "Error generating token" }, { status: 500 });
    }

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
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
   }

}
