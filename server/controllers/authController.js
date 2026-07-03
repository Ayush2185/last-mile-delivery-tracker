const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// =======================
// Register Customer
// =======================

exports.register = async (req, res) => {

    try {

        const {

            name,

            email,

            phone,

            password

        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({

                success: false,

                message: "User already exists"

            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            name,

            email,

            phone,

            password: hashedPassword,

            role: "customer"

        });

        const userResponse = user.toObject();

        delete userResponse.password;

        res.status(201).json({

            success: true,

            message: "Registration Successful",

            token: generateToken(user._id),

            user: userResponse

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================
// Login
// =======================

exports.login = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Password"

            });

        }

        const userResponse = user.toObject();

        delete userResponse.password;

        res.json({

            success: true,

            message: "Login Successful",

            token: generateToken(user._id),

            user: userResponse

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};