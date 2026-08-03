import axios from "axios";
import Booking from "../models/Booking.js";
import Train from "../models/Train.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
export const chatWithAI = async (req,res)=>{

try{

const {message}=req.body;

let userId=null;

const authHeader=req.headers.authorization;


if(authHeader && authHeader.startsWith("Bearer ")){

try{

const token=authHeader.split(" ")[1];

const decoded=jwt.verify(
token,
process.env.JWT_SECRET
);

userId=decoded.id;

}
catch(error){

userId=null;

}

}
    const msg = message.toLowerCase();


    // =======================================
    // USER CONTEXT
    // =======================================

  const currentUser = await User.findById(userId).select(
  "fullName email phone"
);

    const latestBooking = await Booking.findOne({
      user: userId
    })
      .populate("train")
      .sort({ createdAt: -1 });

    let userContext = `
User Name : ${currentUser?.fullName || "Unknown"}
Email : ${currentUser?.email || ""}
Phone : ${currentUser?.phone || ""}
`;

    if (latestBooking) {

      userContext += `

Latest Journey

Passenger : ${latestBooking.passengerName}

Train : ${latestBooking.train.trainName}

Train Number : ${latestBooking.train.trainNumber}

From : ${latestBooking.train.source}

To : ${latestBooking.train.destination}

Seat : ${latestBooking.seatNumber}

PNR : ${latestBooking.pnr}

Journey Date : ${latestBooking.journeyDate
          .toISOString()
          .substring(0, 10)}

Status : ${latestBooking.bookingStatus}
`;

    }



    // =================================================
    // 1. SEARCH BOOKING BY PNR
    // =================================================


    const pnrMatch = message.match(/PNR\d+/i);


    if (pnrMatch) {


      const pnr = pnrMatch[0].toUpperCase();



      const booking = await Booking.findOne({

        pnr: pnr,
        user: userId

      })
        .populate("train");



      if (!booking) {

        return res.json({

          success: true,

          reply:
            `Sorry, ${pnr} ki booking nahi mili.`

        });

      }



      return res.json({

        success: true,


        reply:
          `🎫 Booking Details

Passenger Name : ${booking.passengerName}
Age : ${booking.age}
Gender : ${booking.gender}

🚆 Train Name : ${booking.train.trainName}
Train Number : ${booking.train.trainNumber}

From : ${booking.train.source}
To : ${booking.train.destination}

PNR : ${booking.pnr}
Seat : ${booking.seatNumber}

Journey Date : ${booking.journeyDate.toISOString().substring(0, 10)}

Booking Status : ${booking.bookingStatus}`

      });


    }






    // =================================================
    // 2. SHOW MY BOOKINGS
    // =================================================


    if (

      msg.includes("my booking") ||
      msg.includes("my bookings") ||
      msg.includes("my ticket") ||
      msg.includes("show booking")

    ) {



      const bookings = await Booking.find({

        user: userId

      })
        .populate("train")
        .sort({

          createdAt: -1

        });



      if (bookings.length === 0) {


        return res.json({

          success: true,

          reply:
            "You don't have any bookings yet. 😊"

        });


      }



      let reply =
        `🎫 Your Booking Details:

`;



      bookings.forEach((booking, index) => {


        reply +=
          `
${index + 1}. 🚆 ${booking.train.trainName}

Train No : ${booking.train.trainNumber}

From : ${booking.train.source}
To : ${booking.train.destination}

PNR : ${booking.pnr}
Seat : ${booking.seatNumber}

Journey Date : ${booking.journeyDate.toISOString().substring(0, 10)}

Status : ${booking.bookingStatus}

----------------------

`;

      });



      return res.json({

        success: true,

        reply

      });


    }


    // ========================================
    // CANCEL TICKET
    // ========================================

    if (
      msg.includes("cancel ticket") ||
      msg.includes("cancel my ticket") ||
      msg.includes("cancel booking")
    ) {

      const booking = await Booking.findOne({
        user: userId,
        bookingStatus: "Confirmed"
      }).sort({ createdAt: -1 }).populate("train");

      if (!booking) {

        return res.json({
          success: true,
          reply: "You don't have any active booking."
        });

      }

      booking.bookingStatus = "Cancelled";

      await booking.save();

      return res.json({

        success: true,

        reply:
          `✅ Your ticket has been cancelled successfully.

PNR : ${booking.pnr}

Train : ${booking.train.trainName}

Refund will be processed shortly.`

      });

    }


    // ========================================
    // MY PROFILE
    // ========================================

    if (
      msg.includes("my profile") ||
      msg.includes("profile") ||
      msg.includes("my details")
    ) {

      const user = await User.findById(userId);

      return res.json({

        success: true,

        reply:
          `👤 Profile

Name : ${user.fullName}

Email : ${user.email}
Phone : ${user.phone}`

      });

    }

    // ========================================
// NEXT JOURNEY
// ========================================

if(
msg.includes("next journey") ||
msg.includes("my next train")
){

const booking=await Booking.findOne({
user:userId
})
.populate("train")
.sort({journeyDate:1});

if(!booking){

return res.json({
success:true,
reply:"No upcoming journey found."
});

}

return res.json({

success:true,

reply:
`🚆 Your next journey

Train : ${booking.train.trainName}

From : ${booking.train.source}

To : ${booking.train.destination}

Seat : ${booking.seatNumber}

Date : ${booking.journeyDate.toISOString().substring(0,10)}`

});

}
    // =================================================
    // 3. SEARCH TRAIN BY NUMBER
    // =================================================

    const numberMatch = message.match(/\b\d{4,6}\b/);

    if (numberMatch) {

      const trainNumber = numberMatch[0];

      const train = await Train.findOne({
        trainNumber: trainNumber
      });


      if (!train) {

        return res.json({
          success: true,
          reply: `Sorry, train number ${trainNumber} ki information nahi mili.`
        });

      }


      return res.json({
        success: true,
        reply:
          `🚆 Train Details

Train Name : ${train.trainName}
Train Number : ${train.trainNumber}

From : ${train.source}
To : ${train.destination}

Departure : ${train.departureTime}
Arrival : ${train.arrivalTime}

Fare : ₹${train.fare}
Seats Available : ${train.availableSeats}

Type : ${train.trainType}
Status : ${train.status}`
      });

    }



    // =================================================
    // 4. SEARCH TRAIN BY NAME
    // =================================================

    const allTrains = await Train.find();


    const matchedTrain = allTrains.find(train =>
      msg.includes(train.trainName.toLowerCase())
    );


    if (matchedTrain) {

      return res.json({
        success: true,
        reply:
          `🚆 Train Details

Train Name : ${matchedTrain.trainName}
Train Number : ${matchedTrain.trainNumber}

From : ${matchedTrain.source}
To : ${matchedTrain.destination}

Departure : ${matchedTrain.departureTime}
Arrival : ${matchedTrain.arrivalTime}

Fare : ₹${matchedTrain.fare}
Seats Available : ${matchedTrain.availableSeats}

Type : ${matchedTrain.trainType}
Status : ${matchedTrain.status}`
      });

    }



    // =================================================
    // 5. SEARCH FROM TO TRAIN
    // =================================================

    let source = "";
    let destination = "";



    if (msg.includes(" se ")) {

      let data = msg.split(" se ");

      source = data[0]
        .replace("train", "")
        .replace("trains", "")
        .trim();


      destination = data[1]
        .replace("train", "")
        .replace("trains", "")
        .replace("batao", "")
        .replace("dikhao", "")
        .replace("chahiye", "")
        .trim();

    }



    else if (msg.includes(" to ")) {

      let data = msg.split(" to ");

      source = data[0]
        .replace("train", "")
        .replace("trains", "")
        .trim();


      destination = data[1]
        .replace("train", "")
        .replace("trains", "")
        .replace("batao", "")
        .replace("dikhao", "")
        .replace("chahiye", "")
        .trim();

    }



    if (source && destination) {


      const trains = await Train.find({

        source: {
          $regex: `^${source}$`,
          $options: "i"
        },

        destination: {
          $regex: `^${destination}$`,
          $options: "i"
        }

      });



      if (trains.length === 0) {

        return res.json({
          success: true,
          reply: `Sorry, ${source} se ${destination} ke liye koi train available nahi mili.`
        });

      }



      let reply =
        `🚆 ${source} → ${destination} Trains:

`;



      trains.forEach((train, index) => {

        reply +=
          `${index + 1}. ${train.trainName}

Train No : ${train.trainNumber}
Departure : ${train.departureTime}
Arrival : ${train.arrivalTime}
Fare : ₹${train.fare}
Seats Available : ${train.availableSeats}
Type : ${train.trainType}
Status : ${train.status}

`;

      });



      return res.json({
        success: true,
        reply
      });

    }
    // =================================================
    // 6. SEARCH BY STATION ONLY
    // =================================================

    if (
      msg.includes("station") ||
      msg.includes("train") ||
      msg.includes("trains")
    ) {

      let station = msg
        .replace("train", "")
        .replace("trains", "")
        .replace("station", "")
        .replace("batao", "")
        .replace("dikhao", "")
        .replace("chahiye", "")
        .trim();



      if (station) {


        const trains = await Train.find({

          $or: [

            {
              source: {
                $regex: station,
                $options: "i"
              }
            },

            {
              destination: {
                $regex: station,
                $options: "i"
              }
            }

          ]

        });



        if (trains.length > 0) {


          let reply =
            `🚆 ${station.toUpperCase()} Station Trains:

`;



          trains.forEach((train, index) => {


            reply +=
              `${index + 1}. ${train.trainName}

Train No : ${train.trainNumber}

${train.source} → ${train.destination}

Departure : ${train.departureTime}
Arrival : ${train.arrivalTime}

Fare : ₹${train.fare}
Status : ${train.status}

`;

          });



          return res.json({

            success: true,
            reply

          });


        }

      }

    }



    // =================================================
    // 7. NORMAL AI CHAT
    // =================================================


    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {

        model: "inclusionai/ling-3.0-flash:free",

        messages: [

          {

            role: "system",

            content: `
You are XERO AI, an intelligent Railway Reservation Assistant.

Current Logged-in User:

${userContext}

You already know the user's latest booking.

If the user asks:

- my seat
- my ticket
- my train
- my PNR
- my booking
- next journey
- where am I travelling
- booking status

Answer directly using the above information.

If the user asks railway-related questions, answer politely.

Always reply in simple English.

Keep answers short, friendly and helpful.

Never say "I don't know" if the information is available above.
`

          },

          {

            role: "user",
            content: message

          }

        ]

      },

      {

        headers: {

          Authorization:
            `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "Content-Type": "application/json",

          "HTTP-Referer": "http://localhost:5173",

          "X-Title": "Railway Reservation Portal"

        }

      }

    );



    return res.json({

      success: true,

      reply:
        response.data.choices[0].message.content

    });



  }

  catch (error) {


    console.log(
      error.response?.data || error.message
    );


    return res.status(500).json({

      success: false,

      message: "AI Server Error"

    });


  }

};