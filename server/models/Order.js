const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    agent:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },

    pickupAddress:{
        type:String,
        required:true
    },

    dropAddress:{
        type:String,
        required:true
    },

    pickupPincode:{
        type:String,
        required:true
    },

    dropPincode:{
        type:String,
        required:true
    },

    pickupZone:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Zone"
    },

    dropZone:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Zone"
    },

    length:Number,

    breadth:Number,

    height:Number,

    actualWeight:Number,

    volumetricWeight:Number,

    billableWeight:Number,

    orderType:{
        type:String,
        enum:["B2B","B2C"]
    },

    paymentType:{
        type:String,
        enum:["Prepaid","COD"]
    },

    deliveryCharge:Number,

    status:{
        type:String,
        enum:[
            "Pending",
            "Assigned",
            "Picked Up",
            "In Transit",
            "Out For Delivery",
            "Delivered",
            "Failed"
        ],
        default:"Pending"
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Order",orderSchema);