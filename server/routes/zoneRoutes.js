const express = require("express");

const router = express.Router();

const {

    createZone,

    getZones

} = require("../controllers/zoneController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post(
    "/",
    protect,
    authorize("admin"),
    createZone
);

router.get("/", protect, getZones);

module.exports = router;