import dbConnect from "@/lib/mongoose";
import Order from "@/models/Order";
import { NextResponse } from "next/server";


export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('id');

  if (!orderId) {
    return NextResponse.json(
      { error: 'Order ID is required' }, 
      { status: 400 }
    );
  }

  try {
    await dbConnect();
    const order = await Order.findById(orderId);

    if (!order) {
      return new Response('Order not found', { status: 404 });
    }

    return NextResponse.json({ order }, { status: 200 });
  } catch (error) {
    console.error('Error fetching order details:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}