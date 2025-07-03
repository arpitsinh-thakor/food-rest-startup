const { default: mongoose, Mongoose } = require("mongoose");


const ProductSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    productName: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    productImages: {
        type: [String],
        required: true,
        validate: [
            {
                validator: function (v) {
                    return v.length > 0 && v.length <= 4;
                },
                message: "At least one image is required."
            },
            {
                validator: function (v) {
                    return v.every(url => /^https?:\/\/.+\.(jpg|jpeg|png|gif)$/.test(url));
                },
                message: "All images must be valid URLs."
            }
        ]
    },
    category: {
        type: String,
        required: true,
    },
    quantity:{
        type: Number,
        required: true,
        min: 1,
    },
    price: {
        type: Number,
        required: true,
        min: 0.01,
    },
    weight: {
        type: String,
        required: true,
        trim: true,
    },
    selfLife: {
        type: Number,
        required: true,
        trim: true,
    },
    isNewProduct: {
        type: Boolean,
        default: true,
    },
    discountPercentage: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
},
{
    timestamps: true,
});

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);
module.exports = Product;