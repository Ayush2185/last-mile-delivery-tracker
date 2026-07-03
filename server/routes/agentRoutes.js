const express = require("express");

const router = express.Router();

const {

    createAgent,

    getAgents,

    updateAvailability,

    getAssignedOrders,

    deleteAgent

} = require("../controllers/agentController");

const {

    protect

} = require("../middleware/authMiddleware");

const {

    authorize

} = require("../middleware/roleMiddleware");

// ======================
// Admin Routes
// ======================

// Create Agent
router.post(

    "/",

    protect,

    authorize("admin"),

    createAgent

);

// Get All Agents
router.get(

    "/",

    protect,

    authorize("admin"),

    getAgents

);

// Delete Agent
router.delete(

    "/:id",

    protect,

    authorize("admin"),

    deleteAgent

);

// ======================
// Agent Routes
// ======================

// Update Availability
router.patch(

    "/availability",

    protect,

    authorize("agent"),

    updateAvailability

);

// Get Assigned Orders
router.get(

    "/assigned-orders",

    protect,

    authorize("agent"),

    getAssignedOrders

);

module.exports = router;