import Booking from "../models/Booking.js";


export const createBooking = async(req,res)=>{

    try{

        const {
            train,
            passengerName,
            age,
            gender,
            journeyDate,
            seatNumber
        } = req.body;


        const pnr =
        "PNR" + Date.now();


        const booking = await Booking.create({

            user:req.user.id,

            train,

            passengerName,

            age,

            gender,

            journeyDate,

            seatNumber,

            pnr

        });


        res.status(201).json({

            success:true,

            message:"Ticket Booked Successfully",

            booking

        });


    }
    catch(error){

        console.log(error);

        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

};
export const getMyBookings = async(req,res)=>{

    try{

        const bookings = await Booking.find({
            user:req.user.id
        })
        .populate("train")
        .sort({createdAt:-1});


        res.status(200).json({
            success:true,
            count:bookings.length,
            bookings
        });


    }
    catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};
export const cancelBooking = async(req,res)=>{

    try{

        const booking = await Booking.findById(req.params.id);

        if(!booking){

            return res.status(404).json({
                success:false,
                message:"Booking not found"
            });

        }

        if(booking.user.toString() !== req.user.id){

            return res.status(403).json({
                success:false,
                message:"Not Allowed"
            });

        }

        booking.bookingStatus="Cancelled";

        await booking.save();

        res.status(200).json({

            success:true,

            message:"Ticket Cancelled Successfully",

            booking

        });

    }
    catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};
