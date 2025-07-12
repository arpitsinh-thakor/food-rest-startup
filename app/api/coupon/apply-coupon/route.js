// app/api/apply-coupon/route.js
import { NextResponse } from 'next/server';
import Coupon from '@/models/Coupon';
import dbConnect from '@/lib/mongoose';

export async function POST(req) {
  await dbConnect();
  const { code } = await req.json();
    if (!code || typeof code !== 'string') {
        return NextResponse.json({ error: 'Invalid coupon code' }, { status: 400 });
    }

  try {
    const coupon = await Coupon.findOne({ code: code.trim().toUpperCase() });

    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ error: 'Invalid or inactive coupon' }, { status: 400 });
    }

    const now = new Date();

    if (coupon.expirationDate < now) {
      return NextResponse.json({ error: 'Coupon has expired' }, { status: 400 });
    }

    if (coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ error: 'Coupon usage limit reached' }, { status: 400 });
    }

    coupon.usedCount += 1;
    await coupon.save();

    return NextResponse.json({
      success: true,
      code: coupon.code,
      valid: true,
      discountPercentage: coupon.discountPercentage,
      message: `Coupon applied: ${coupon.discountPercentage}% off`,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to apply coupon' }, { status: 500 });
  }
}
