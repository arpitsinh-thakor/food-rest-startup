import dbConnect from "@/lib/mongoose";
import limiter from "@/lib/rateLimiter";
import Order from "@/models/Order";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const headers = await limiter.checkNext(req, 5, ip); 

     console.log('Received GET request for order creation');
    console.log('IP:', ip);
    console.log('Limiter headers:', {
      limit: headers.get('X-RateLimit-Limit'),
      remaining: headers.get('X-RateLimit-Remaining'),
    });

    return NextResponse.json(
      {
        message: 'Allowed',
        limit: headers.get('X-RateLimit-Limit'),
        remaining: headers.get('X-RateLimit-Remaining'),
      },
      { headers }
    );
  } catch {
    return NextResponse.json({ error: 'Rate limit exceeded..' }, { status: 429 });
  }
}

export async function POST(req) {

    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';

    try{
        const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
        const headers = await limiter.checkNext(req, 5, ip); 
        if (!headers) {
            return NextResponse.json(
                { error: "Rate limit exceeded" },
                { status: 429 }
            );
        }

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