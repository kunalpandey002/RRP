import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    train:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Train",
        required:true
    },

    passengerName:{
        type:String,
        required:true
    },

    age:{
        type:Number,
        required:true
    },

    gender:{
        type:String,
        required:true
    },

    journeyDate:{
        type:Date,
        required:true
    },

    seatNumber:{
        type:String,
        required:true
    },

    pnr:{
        type:String,
        unique:true
    },

    bookingStatus:{
        type:String,
        default:"Confirmed"
    }

},
{
    timestamps:true
}
);


const Booking = mongoose.model("Booking",bookingSchema);

export default Booking;
