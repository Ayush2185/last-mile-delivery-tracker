const express = require("express");

const router = express.Router();

const { getCustomers } = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

const { authorize } = require("../middleware/roleMiddleware");

router.get(
    "/customers",
    protect,
    authorize("admin"),
    getCustomers
);

module.exports = router;