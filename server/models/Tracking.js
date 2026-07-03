const mongoose = require("mongoose");

const trackingSchema = new mongoose.Schema(
{
    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Order",
        required:true
    },

    status:{
        type:String,
        required:true
    },

    actor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    remarks:{
        type:String,
        default:""
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Tracking",trackingSchema);