const { default: mongoose, Mongoose } = require("mongoose");


const UserSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: function () {
            return !this.provider || this.provider === "credentials";
        },
    },
    phone: {
        type: String,
        required: false,
    },
    address: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Address",
        required: false,
    }],
    isVerified: {
        type: Boolean,
        default: false,
    },
    isSeller: {
        type: Boolean,
        default: false,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    image:{
        type: String,
    },
    provider: {
        type: String,
        default: "credentials",
    },
    googleId: {
        type: String,
        unique: true,
    },
    paymentHistory: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Payment",
    }],
},
{
    timestamps: true,
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
module.exports = User;

// name: {
//         type: String,
//     },
//     image: {
//         type: String,
//     },
//     provider:{
//         type: String,
//         enum: ["google", "facebook", "instagram" ,"local"],
//         default: "local",
//     }