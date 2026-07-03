const User = require("../models/User");

exports.getCustomers = async (req, res) => {

    try {

        const customers = await User.find({
            role: "customer"
        }).select("-password");

        res.json({
            success: true,
            customers
        });

    }

    catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};