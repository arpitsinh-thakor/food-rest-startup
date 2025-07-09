const { default: mongoose } = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
        productName: {
            type: String,
            required: true,
            trim: true,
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
    },
  ],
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
    enum: ["Pending", "Accepted and Preparing", "Shipped", "Delivered", "Cancelled"],
    default: "Pending",
  },
  shippingAddress: {
    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: true },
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
    enum: [
      "Credit Card",
      "Debit Card",
      "UPI",
      "Net Banking",
      "Waller"
    ],
    required: true,
    default: "UPI",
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
  orderData: {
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
  discount: {
    type: Number,
    default: 0,
  },
  discountAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  taxAmount: {
    type: Number,
    required: true,
    min: 0,
    },
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
module.exports = Order;
