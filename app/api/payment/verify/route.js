import Payment from "@/models/Payment";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request) {
    const body = await request.json();
    const {userId} = body;

    if (!userId) {
        return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    try{
        const payments = await Payment.find({ userId: userId })
            .populate('orderId', 'totalAmount items orderDate status')
            .sort({ createdAt: -1 }) // Sort by creation date, most recent first
            .lean(); // Use lean for better performance

        if (!payments || payments.length === 0) {
            return NextResponse.json({ message: 'No payments found for this user' }, { status: 404 });
        }

        return NextResponse.json(payments, { status: 200 });
    } 
    catch (error) {
        console.error('Error fetching payments:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}