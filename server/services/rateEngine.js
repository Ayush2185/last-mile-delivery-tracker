const Zone = require("../models/Zone");
const RateCard = require("../models/RateCard");

const calculateRate = async ({
    pickupPincode,
    dropPincode,
    length,
    breadth,
    height,
    actualWeight,
    orderType,
    paymentType
}) => {

    // Find pickup zone
    const pickupZone = await Zone.findOne({
        pincodes: pickupPincode
    });

    if (!pickupZone) {
        throw new Error("Pickup Zone Not Found");
    }

    // Find drop zone
    const dropZone = await Zone.findOne({
        pincodes: dropPincode
    });

    if (!dropZone) {
        throw new Error("Drop Zone Not Found");
    }

    // Calculate volumetric weight
    const volumetricWeight =
        (length * breadth * height) / 5000;

    // Billable weight
    const billableWeight = Math.max(
        actualWeight,
        volumetricWeight
    );

    // Find rate card
    const rateCard = await RateCard.findOne({
        fromZone: pickupZone._id,
        toZone: dropZone._id,
        orderType
    });

    if (!rateCard) {
        throw new Error("Rate Card Not Found");
    }

    let total =
        rateCard.baseRate +
        billableWeight * rateCard.perKgRate;

    let codCharge = 0;

    if (paymentType === "COD") {
        total += rateCard.codCharge;
        codCharge = rateCard.codCharge;
    }

    return {

        pickupZone,

        dropZone,

        volumetricWeight,

        billableWeight,

        baseRate: rateCard.baseRate,

        perKgRate: rateCard.perKgRate,

        codCharge,

        deliveryCharge: total

    };

};

module.exports = calculateRate;