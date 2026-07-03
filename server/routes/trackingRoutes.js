const express = require("express");

const router = express.Router();

const {
    updateStatus,
    getTrackingHistory
} = require("../controllers/trackingController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// Agent/Admin update order status
router.patch(
    "/:id",
    protect,
    authorize("agent", "admin"),
    updateStatus
);

// Customer/Admin/Agent view tracking
router.get(
    "/:id",
    protect,
    getTrackingHistory
);

module.exports = router;