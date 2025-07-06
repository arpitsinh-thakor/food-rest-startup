const { default: mongoose } = require("mongoose");


const SellerSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    },
    phone:{
        type: String,
        required: false,
    },
    isSeller:{
        type: Boolean,
        default: true, // Assuming sellers are always sellers
    },
    isVerified:{
        type: Boolean,
        required: true,
        default: false, // Assuming sellers are not verified by default
    },
},{
    timestamps: true,
});

const Seller = mongoose.models.Seller || mongoose.model("Seller", SellerSchema);
module.exports = Seller;
