const mongoose = require("mongoose");

const rateCardSchema = new mongoose.Schema(
    {
        fromZone: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Zone",
            required: true
        },

        toZone: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Zone",
            required: true
        },

        orderType: {
            type: String,
            enum: ["B2B", "B2C"],
            required: true
        },

        baseRate: {
            type: Number,
            required: true
        },

        perKgRate: {
            type: Number,
            required: true
        },

        codCharge: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("RateCard", rateCardSchema);