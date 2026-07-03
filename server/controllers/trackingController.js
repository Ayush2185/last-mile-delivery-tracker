const Tracking = require("../models/Tracking");
const Order = require("../models/Order");
const User = require("../models/User");
const sendOrderStatusEmail = require("../services/notificationService");

// Update Order Status
exports.updateStatus = async (req, res) => {

    try {

        const { status, remarks } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Update current order status
        order.status = status;

        await order.save();

        // Save immutable tracking history
        await Tracking.create({
            order: order._id,
            status,
            actor: req.user._id,
            remarks
        });

        // Send email to customer
        try {

    const customer = await User.findById(order.customer);

    if (customer) {

        await sendOrderStatusEmail(
            customer.email,
            customer.name,
            order._id,
            status
        );

    }

} catch (err) {

    console.log("Email sending failed:", err.message);

}

        res.json({
            success: true,
            message: "Order status updated successfully",
            order
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get Tracking Timeline
exports.getTrackingHistory = async (req, res) => {

    try {

        const history = await Tracking.find({
            order: req.params.id
        })
            .populate("actor", "name role")
            .sort({ createdAt: 1 });

        res.json({
            success: true,
            history
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};