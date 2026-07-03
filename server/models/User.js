const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        phone: {
            type: String
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["customer", "admin", "agent"],
            default: "customer"
        },

        zone: {
            type: String,
            default: ""
        },

        available: {
            type: Boolean,
            default: true
        },

        currentLocation: {
            lat: Number,
            lng: Number
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);