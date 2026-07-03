const Order = require("../models/Order");
const Tracking = require("../models/Tracking");
const calculateRate = require("../services/rateEngine");
const assignAgent = require("../services/assignmentService");

// Create Order
exports.createOrder = async (req, res) => {

    try {

        const {
            pickupAddress,
            dropAddress,
            pickupPincode,
            dropPincode,
            length,
            breadth,
            height,
            actualWeight,
            orderType,
            paymentType,
            customerId
        } = req.body;

        // Calculate Delivery Charge
        const rate = await calculateRate({
            pickupPincode,
            dropPincode,
            length,
            breadth,
            height,
            actualWeight,
            orderType,
            paymentType
        });

        // Auto Assign Delivery Agent
        const agent = await assignAgent(rate.pickupZone);

        // Create Order
        const order = await Order.create({

            customer:
                req.user.role === "admin"
                    ? customerId
                    : req.user._id,

            agent: agent ? agent._id : null,

            pickupAddress,

            dropAddress,

            pickupPincode,

            dropPincode,

            pickupZone: rate.pickupZone._id,

            dropZone: rate.dropZone._id,

            length,

            breadth,

            height,

            actualWeight,

            volumetricWeight: rate.volumetricWeight,

            billableWeight: rate.billableWeight,

            orderType,

            paymentType,

            deliveryCharge: rate.deliveryCharge,

            status: agent ? "Assigned" : "Pending"

        });

        // Create First Tracking Record
        await Tracking.create({

            order: order._id,

            status: order.status,

            actor: req.user._id,

            remarks: "Order Created"

        });

        res.status(201).json({

            success: true,

            message: "Order Created Successfully",

            order,

            assignedAgent: agent
                ? {
                      id: agent._id,
                      name: agent.name,
                      email: agent.email,
                      phone: agent.phone
                  }
                : null,

            priceBreakdown: {

                baseRate: rate.baseRate,

                perKgRate: rate.perKgRate,

                volumetricWeight: rate.volumetricWeight,

                billableWeight: rate.billableWeight,

                codCharge: rate.codCharge,

                deliveryCharge: rate.deliveryCharge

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

// Customer Orders
exports.getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({

            customer: req.user._id

        })
            .populate("pickupZone")
            .populate("dropZone")
            .populate("agent", "-password");

        res.json({

            success: true,

            count: orders.length,

            orders

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Admin - Get All Orders
exports.getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("customer", "-password")
            .populate("agent", "-password")
            .populate("pickupZone")
            .populate("dropZone");

        res.json({

            success: true,

            count: orders.length,

            orders

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};