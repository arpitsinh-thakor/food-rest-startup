const { default: mongoose } = require("mongoose");


const OrderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        price: {
            type: Number,
            required: true,
            min: 0.01,
        },
    }],
    totalAmount: {
        type: Number,
        required: true,
        min: 0.01,
    },
    orderDate: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        enum: ["Pending", "Shipped", "Delivered", "Cancelled"],
        default: "Pending",
    },
    shippingAddress: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Address",
        required: true,
        trim: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
    },
    paymentMethod: {
        type: String,
        enum: ["Credit Card", "Debit Card", "UPI", "Cash on Delivery", "Net Banking"],
        required: true,
    },
    paymentStatus: {
        type: String,
        enum: ["Pending", "Completed", "Failed"],
        default: "Pending",
    },
    trackingNumber: {
        type: String,
        trim: true,
        default: null,
    },
    courierService: {
        type: String,
        trim: true,
        default: null,
    },
    deliveryDate: {
        type: Date,
        default: null,
        timestamps: true,
    },
    estimatedDeliveryDate: {
        type: Date,
        default: null,
    },
    orderNotes: {
        type: String,
        trim: true,
        default: null,
    },
    couponCode: {
        type: String,
        trim: true,
        default: null,
    },
    discountAmount: {
        type: Number,
        default: 0,
    },

}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
module.exports = Order;