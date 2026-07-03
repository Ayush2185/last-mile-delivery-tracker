const User = require("../models/User");

const assignAgent = async (pickupZone) => {

    const agent = await User.findOne({
        role: "agent",
        available: true,
        zone: pickupZone.zoneName
    });

    if (!agent) {
        return null;
    }

    return agent;
};

module.exports = assignAgent;