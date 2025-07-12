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
  originalPrice: {
    type: Number,
    required: true,
    min: 0.01,
  },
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
    addressLine1: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100 
    },
    addressLine2: {
      type: String,
      trim: true,
      maxlength: 100
    },
    city: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50
    },
    state: {
      type: String,
      required: true,
      trim: true,
      enum: [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
        "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
        "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
        "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
        "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi",
        "Jammu and Kashmir", "Ladakh", "Puducherry", "Chandigarh", "Andaman and Nicobar Islands",
        "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep"
        ]
    },
    zipCode: {
      type: String,
      required: true,
      match: /^[1-9][0-9]{5}$/, 
    },
    country: {
      type: String,
      required: true,
      default: "India",
      enum: ["India"]
    }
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
  shippingAmount: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
module.exports = Order;
