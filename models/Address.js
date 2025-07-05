const { default: mongoose, Mongoose } = require("mongoose");

const AddressSchema = new mongoose.Schema({
    addressLine1: {
        type: String,
        required: true,
    },
    addressLine2: {
        type: String,
        required: false,
    },
    city: {
        type: String,
        required: true,
    },
    state: {
        type: String,
        required: true,
    },
    zipCode: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
        default: 'India',
    },
}, {
    timestamps: true,
});

const Address = mongoose.models.Address || mongoose.model('Address', AddressSchema);
module.exports = Address;