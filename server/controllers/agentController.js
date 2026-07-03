const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Order = require("../models/Order");

// Create Delivery Agent
exports.createAgent = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            password,
            zone
        } = req.body;

        const existing = await User.findOne({ email });

        if (existing) {

            return res.status(400).json({
                success: false,
                message: "Agent already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const agent = await User.create({

            name,
            email,
            phone,
            password: hashedPassword,
            role: "agent",
            zone,
            available: true

        });

        const response = agent.toObject();

        delete response.password;

        res.status(201).json({

            success: true,
            agent: response

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// Get All Agents
exports.getAgents = async (req, res) => {

    try {

        const agents = await User.find({

            role: "agent"

        }).select("-password");

        res.json({

            success: true,
            agents

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// Get Orders Assigned To Logged-in Agent
exports.getAssignedOrders = async (req, res) => {

    try {

        const orders = await Order.find({

            agent: req.user._id

        })
            .populate("customer", "name email phone")
            .populate("pickupZone", "zoneName")
            .populate("dropZone", "zoneName");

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

// Change Availability
exports.updateAvailability = async (req, res) => {

    try {

        const { available } = req.body;

        const agent = await User.findByIdAndUpdate(

            req.user._id,

            { available },

            { new: true }

        ).select("-password");

        res.json({

            success: true,
            agent

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// Delete Agent
exports.deleteAgent = async (req, res) => {

    try {

        const agent = await User.findById(req.params.id);

        if (!agent) {

            return res.status(404).json({

                success: false,
                message: "Agent not found"

            });

        }

        if (agent.role !== "agent") {

            return res.status(400).json({

                success: false,
                message: "Only agents can be deleted"

            });

        }

        // Remove agent from existing orders
        await Order.updateMany(

            { agent: req.params.id },

            { $set: { agent: null } }

        );

        // Delete agent permanently
        await User.findByIdAndDelete(req.params.id);

        res.json({

            success: true,
            message: "Agent deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};