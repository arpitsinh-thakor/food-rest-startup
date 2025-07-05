import { NextResponse } from 'next/server';
import User from '@/models/User';
import Address from '@/models/Address';
import dbConnect from '@/lib/mongoose';

export async function DELETE(req) {
  try {
    await dbConnect();
    const { userId, addressId } = await req.json();

    await Address.findByIdAndDelete(addressId);
    await User.findByIdAndUpdate(userId, { $pull: { address: addressId } });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Delete address error:', err);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
