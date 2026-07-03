const Zone = require("../models/Zone");

// Create Zone
exports.createZone = async (req, res) => {
    try {

        const { zoneName, pincodes } = req.body;

        const zone = await Zone.create({
            zoneName,
            pincodes
        });

        res.status(201).json({
            success: true,
            zone
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Get All Zones
exports.getZones = async (req, res) => {

    try {

        const zones = await Zone.find();

        res.json({
            success: true,
            zones
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};