const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Plan",
        required: true
    },

    startDate: {
        type: Date,
        default: Date.now
    },

    expiryDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        default: "active"
    }

}, { timestamps: true });

module.exports = mongoose.model("Membership", membershipSchema);