import Payment from "@/models/Payment";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { validateWebhookSignature } from "razorpay/dist/utils/razorpay-utils";


export async function POST(request){
    try {
        const webhookBody = await request.body;
        const webhookSignature = request.headers['x-razorpay-signature'];
        if(!webhookBody) {return NextResponse.json({ error: 'Missing webhook body' }, { status: 400 });}
        if (!webhookSignature) {return NextResponse.json({ error: 'Missing webhook signature' }, { status: 400 });}

        const isWebhookValid = validateWebhookSignature(
            JSON.stringify(webhookBody), 
            webhookSignature, 
            process.env.NEXT_PUBLIC_RAZORPAY_WEBHOOK_SECRET
        )
        if (!isWebhookValid) {return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });}

        const {event, payload} = webhookBody;

        if(event === 'payment.captured') {
            const paymentDetails = payload.payment.entity;
            const payment = await Payment.findOneAndUpdate(
                { razorpayOrderId: paymentDetails.id },
                {
                    status: paymentDetails.status,
                    amount: paymentDetails.amount / 100, 
                    currency: paymentDetails.currency,
                    receipt: paymentDetails.receipt,
                    notes: paymentDetails.notes || {},
                    updatedAt: new Date(),
                },
                { new: true }
            );

            if (!payment) {
                return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
            }

            const userId = await User.findOne({ _id: payment.userId }, '_id').lean();
            if (!userId) {
                return NextResponse.json({ error: 'User not found' }, { status: 404 });
            }
            await User.updateOne(
                { _id: userId._id },
                { $push: { paymentHistory: payment._id } }
            );
        }
        else if(event === 'payment.paid'){
            const paymentDetails = payload.payment.entity;
            const payment = await Payment.findOneAndUpdate(
                { razorpayOrderId: paymentDetails.id },
                {
                    status: paymentDetails.status,
                    razorpayPaymentId: paymentDetails.id,
                    razorpaySignature: paymentDetails.signature,
                    amount: paymentDetails.amount / 100, 
                    currency: paymentDetails.currency,
                    receipt: paymentDetails.receipt,
                    notes: paymentDetails.notes || {},
                    updatedAt: new Date(),
                },
                { new: true }
            );
            if (!payment) {
                return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
            }
        }
        else {
            return NextRequest.json({ error: 'Unsupported event type' }, { status: 400 });
        }
        return NextRequest.json({ success: true, message: 'Payment verified successfully' }, { status: 200 });

    } catch (error) {
        console.error('Error verifying payment:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}