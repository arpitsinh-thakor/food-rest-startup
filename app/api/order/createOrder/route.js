import dbConnect from "@/lib/mongoose";
import Order from "@/models/Order";
import { NextResponse } from "next/server";

export async function GET(req){
    return new Response(
        JSON.stringify({message: "createOrder API endpoint is working"}),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );
}

export async function POST(req) {
    try{
        const body = await req.json();

        const {
            userId,
            email,
            items,
            totalAmount,
            phoneNumber,
            shippingAddress,
            paymentMethod,
            paymentStatus,
            discount,
            discountAmount,
            taxAmount,
            orderDate,
            status,
            couponCode
        } = body;

        // Validate required fields
        if (!userId || !email || !items || !totalAmount || !phoneNumber || !shippingAddress || !paymentMethod) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        await dbConnect()

        // Create order object
        const orderData = {
            userId,
            email,
            items,
            totalAmount,
            phoneNumber,
            shippingAddress,
            paymentMethod,
            paymentStatus: paymentStatus || "Pending",
            discount: discount || 0,
            discountAmount: discountAmount || 0,
            taxAmount: taxAmount || 0,
            orderDate: orderDate || new Date(),
            status: status || "Pending",
            couponCode: couponCode ? couponCode.trim().toUpperCase() : null
        };

        // Import Order model
        const newOrder = await Order.create(orderData);

        return NextResponse.json(
            { message: "Order created successfully", orderId: newOrder._id },
            { status: 201 }
        );
        
    }
    catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json(
            { error: "Failed to create order", details: error.message },
            { status: 500 }
        );
    }

}