const express = require("express");

const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getAllOrders
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

const { authorize } = require("../middleware/roleMiddleware");

// Customer & Admin Create Order
router.post(
    "/",
    protect,
    authorize("customer", "admin"),
    createOrder
);

// Customer Orders
router.get(
    "/my-orders",
    protect,
    authorize("customer"),
    getMyOrders
);

// Admin Orders
router.get(
    "/",
    protect,
    authorize("admin"),
    getAllOrders
);

module.exports = router;