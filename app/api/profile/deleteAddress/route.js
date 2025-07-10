import { NextResponse } from "next/server";
import User from "@/models/User";
import Address from "@/models/Address";
import dbConnect from "@/lib/mongoose";
import { createLimiter } from "@/lib/rateLimiter";
const limiter = createLimiter("EDIT_ADDRESS");

export async function DELETE(req) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const headers = limiter.checkNext(req, 10, ip);
    if (!headers) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }
    await dbConnect();
    const { userId, addressId } = await req.json();

    await Address.findByIdAndDelete(addressId);
    await User.findByIdAndUpdate(userId, { $pull: { address: addressId } });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete address error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
