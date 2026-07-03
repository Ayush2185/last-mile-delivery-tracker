const Order = require("../models/Order");
const User = require("../models/User");
const Zone = require("../models/Zone");
const RateCard = require("../models/RateCard");

exports.getDashboardStats = async (req, res) => {

    try {

        const totalOrders = await Order.countDocuments();

        const totalAgents = await User.countDocuments({
            role: "agent"
        });

        const totalZones = await Zone.countDocuments();

        const totalRateCards = await RateCard.countDocuments();

        const totalRevenue = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    revenue: {
                        $sum: "$deliveryCharge"
                    }
                }
            }
        ]);

        res.json({

            success: true,

            stats: {

                totalOrders,

                totalAgents,

                totalZones,

                totalRateCards,

                totalRevenue:
                    totalRevenue.length > 0
                        ? totalRevenue[0].revenue
                        : 0

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};