import { NextResponse } from 'next/server';
import Coupon from '@/models/Coupon'; 
import dbConnect from '@/lib/mongoose';

export async function GET() {
  try {
    await dbConnect()
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    return NextResponse.json(coupons);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch coupons' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    const newCoupon = await Coupon.create({
      code: body.code,
      discountPercentage: body.discountPercentage,
      expirationDate: body.expirationDate,
      usageLimit: body.usageLimit || 1,
    });

    return NextResponse.json(newCoupon, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create coupon' }, { status: 500 });
  }
}
