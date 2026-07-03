const mongoose = require("mongoose");

const zoneSchema = new mongoose.Schema(
    {
        zoneName: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        pincodes: [
            {
                type: String
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Zone", zoneSchema);