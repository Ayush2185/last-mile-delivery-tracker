const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const zoneRoutes = require("./routes/zoneRoutes");
const authRoutes = require("./routes/authRoutes");
const rateCardRoutes = require("./routes/rateCardRoutes");
const agentRoutes = require("./routes/agentRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const trackingRoutes = require("./routes/trackingRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/users", userRoutes);
app.use(cookieParser());
app.use("/api/ratecards", rateCardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/zones", zoneRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/orders", orderRoutes);
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Last Mile Delivery Tracker API Running"
    });
});

module.exports = app;