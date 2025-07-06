const { default: mongoose, Mongoose } = require("mongoose");

const AdminSchema = new mongoose.Schema({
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
        required: true,
    },
    isAdmin: {
        type: Boolean,
        default: true, // Assuming admins are always admins
    },
}, {
    timestamps: true,
});

const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
module.exports = Admin;


