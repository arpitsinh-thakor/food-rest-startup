import dbConnect from '@/lib/mongoose';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';


export async function PUT(request) {
    try {
        const body = await request.json();
        const { orderId, ...updatedFields } = body;
        if (!orderId || !updatedFields || Object.keys(updatedFields).length === 0) {
            return NextResponse.json(
                { error: "Invalid request data" },
                { status: 400 }
            );
        }

        await dbConnect();
        
        const updatedOrder = await Order.findByIdAndUpdate(orderId, updatedFields, { new: true });

        if (!updatedOrder) {
            return NextResponse.json(
                { error: "Order not found or update failed" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Order updated successfully", order: updatedOrder },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { error: "Internal server error", details: error.message },
            { status: 500 }
        );
    }
}