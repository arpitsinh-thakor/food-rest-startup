const AddressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types,
        ref: 'User',
        required: true,
    },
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
        default: 'India',
    },
}, {
    timestamps: true,
});

const Address = mongoose.models.Address || mongoose.model('Address', AddressSchema);
module.exports = Address;