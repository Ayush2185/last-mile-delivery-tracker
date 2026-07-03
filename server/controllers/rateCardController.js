const RateCard = require("../models/RateCard");

// Create Rate Card
exports.createRateCard = async (req, res) => {

    try {

        const rateCard = await RateCard.create(req.body);

        res.status(201).json({
            success: true,
            rateCard
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Rate Cards
exports.getRateCards = async (req, res) => {

    try {

        const rateCards = await RateCard.find()
            .populate("fromZone")
            .populate("toZone");

        res.json({
            success: true,
            rateCards
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};