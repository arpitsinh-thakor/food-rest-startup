import { NextResponse } from 'next/server';
import User from '@/models/User';
import dbConnect from "@/lib/mongoose";
import Address from '@/models/Address';
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("EDIT_ADDRESS");

export async function POST(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = await limiter.checkNext(req, 20, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }
    const body = await req.json();
    const { userId, newAddress } = body;

    if (!userId || !newAddress.addressLine1 || !newAddress.city || !newAddress.state || !newAddress.zipCode || !newAddress.country) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    await dbConnect();

    const createNewAddress = await Address.create(
        {
            addressLine1: newAddress.addressLine1,
            addressLine2: newAddress.addressLine2 || '', // Optional field
            city: newAddress.city,
            state: newAddress.state,
            zipCode: newAddress.zipCode,
            country: newAddress.country || 'India', // Default to 'India' if not provided
        }
    )
    if (!createNewAddress) {return NextResponse.json({ success: false, message: 'Failed to create address' }, { status: 500 });}

    const updatedUser = await User.findByIdAndUpdate(
      userId,
        { $push: { address: createNewAddress._id } },
        { new: true, select: '-password' } // Exclude password from the response
    ).populate('address');


    if (!updatedUser) {
      return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, address: updatedUser.address }, { status: 200 });
  } catch (error) {
    console.error('Error in addAddress:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
