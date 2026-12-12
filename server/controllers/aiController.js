
import axios from "axios";
import Booking from "../models/Booking.js";
import Train from "../models/train.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.json({
        success: true,
        reply: "Please enter a message."
      });
    }

    const msg = message.toLowerCase().trim();

    let userId = null;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        userId = decoded.id;
      } catch (error) {
        userId = null;
      }
    }

    // PERSONALIZED GREETING
    if (
      msg === "hello" ||
      msg === "hi" ||
      msg === "hii" ||
      msg === "hey" ||
      msg === "hello xero" ||
      msg === "hi xero" ||
      msg === "hii xero"
    ) {
      let name = "there";

      if (userId) {
        const currentUser = await User.findById(userId).select("fullName");
        name = currentUser?.fullName || "there";
      }

      return res.json({
        success: true,
        reply: `Hello ${name}! 👋 I'm XERO AI, your Railway Assistant. How can I help you today?`
      });
    }

    // PNR SEARCH
    const pnrMatch = message.match(/PNR\d+/i);

    if (pnrMatch) {
      if (!userId) {
        return res.json({
          success: true,
          reply: "Please login first to check your booking."
        });
      }

      const pnr = pnrMatch[0].toUpperCase();

      const booking = await Booking.findOne({
        pnr: pnr,
        user: userId
      }).populate("train");

      if (!booking) {
        return res.json({
          success: true,
          reply: `Sorry, ${pnr} ki booking nahi mili.`
        });
      }

      return res.json({
        success: true,
        reply: `🎫 Booking Details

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

    // MY BOOKINGS
    if (
      msg.includes("my booking") ||
      msg.includes("my bookings") ||
      msg.includes("my ticket") ||
      msg.includes("show booking")
    ) {
      if (!userId) {
        return res.json({
          success: true,
          reply: "Please login first to view your bookings."
        });
      }

      const bookings = await Booking.find({
        user: userId
      })
        .populate("train")
        .sort({ createdAt: -1 });

      if (bookings.length === 0) {
        return res.json({
          success: true,
          reply: "You don't have any bookings yet. 😊"
        });
      }

      let reply = `🎫 Your Booking Details:\n\n`;

      bookings.forEach((booking, index) => {
        reply += `${index + 1}. 🚆 ${booking.train.trainName}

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

    // CANCEL TICKET
    if (
      msg.includes("cancel ticket") ||
      msg.includes("cancel my ticket") ||
      msg.includes("cancel booking")
    ) {
      if (!userId) {
        return res.json({
          success: true,
          reply: "Please login first to cancel your ticket."
        });
      }

      const booking = await Booking.findOne({
        user: userId,
        bookingStatus: "Confirmed"
      })
        .sort({ createdAt: -1 })
        .populate("train");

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
        reply: `✅ Your ticket has been cancelled successfully.

PNR : ${booking.pnr}

Train : ${booking.train.trainName}

Refund will be processed shortly.`
      });
    }

    // MY PROFILE
    if (
      msg.includes("my profile") ||
      msg === "profile" ||
      msg.includes("my details")
    ) {
      if (!userId) {
        return res.json({
          success: true,
          reply: "Please login first to view your profile."
        });
      }

      const user = await User.findById(userId).select(
        "fullName email phone"
      );

      if (!user) {
        return res.json({
          success: true,
          reply: "User profile not found."
        });
      }

      return res.json({
        success: true,
        reply: `👤 Profile

Name : ${user.fullName}

Email : ${user.email}
Phone : ${user.phone}`
      });
    }

    // NEXT JOURNEY
    if (
      msg.includes("next journey") ||
      msg.includes("my next train")
    ) {
      if (!userId) {
        return res.json({
          success: true,
          reply: "Please login first to check your next journey."
        });
      }

      const booking = await Booking.findOne({
        user: userId,
        bookingStatus: "Confirmed",
        journeyDate: { $gte: new Date() }
      })
        .populate("train")
        .sort({ journeyDate: 1 });

      if (!booking) {
        return res.json({
          success: true,
          reply: "No upcoming journey found."
        });
      }

      return res.json({
        success: true,
        reply: `🚆 Your next journey

Train : ${booking.train.trainName}

From : ${booking.train.source}

To : ${booking.train.destination}

Seat : ${booking.seatNumber}

Date : ${booking.journeyDate.toISOString().substring(0, 10)}`
      });
    }

    // TRAIN NUMBER SEARCH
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
        reply: `🚆 Train Details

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

    // TRAIN NAME SEARCH
    const possibleTrainName = message
      .replace(/train/gi, "")
      .replace(/details/gi, "")
      .replace(/information/gi, "")
      .trim();

    if (possibleTrainName.length >= 3) {
      const matchedTrain = await Train.findOne({
        trainName: {
          $regex: possibleTrainName,
          $options: "i"
        }
      });

      if (matchedTrain) {
        return res.json({
          success: true,
          reply: `🚆 Train Details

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
    }

    // SOURCE TO DESTINATION SEARCH
    let source = "";
    let destination = "";

    if (msg.includes(" se ")) {
      const data = msg.split(" se ");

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
    } else if (msg.includes(" to ")) {
      const data = msg.split(" to ");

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
      }).limit(10);

      if (trains.length === 0) {
        return res.json({
          success: true,
          reply: `Sorry, ${source} se ${destination} ke liye koi train available nahi mili.`
        });
      }

      let reply = `🚆 ${source} → ${destination} Trains:\n\n`;

      trains.forEach((train, index) => {
        reply += `${index + 1}. ${train.trainName}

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

    // STATION SEARCH
    if (
      msg.includes("station") ||
      msg.includes("train") ||
      msg.includes("trains")
    ) {
      const station = msg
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
        }).limit(10);

        if (trains.length > 0) {
          let reply = `🚆 ${station.toUpperCase()} Station Trains:\n\n`;

          trains.forEach((train, index) => {
            reply += `${index + 1}. ${train.trainName}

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

    // USER CONTEXT
    let userContext = "No logged-in user.";

    if (userId) {
      const [currentUser, latestBooking] = await Promise.all([
        User.findById(userId).select("fullName email phone"),
        Booking.findOne({
          user: userId
        })
          .populate("train")
          .sort({ createdAt: -1 })
      ]);

      userContext = `
User Name : ${currentUser?.fullName || "Unknown"}
Email : ${currentUser?.email || ""}
Phone : ${currentUser?.phone || ""}
`;

      if (latestBooking && latestBooking.train) {
        userContext += `

Latest Journey

Passenger : ${latestBooking.passengerName}
Train : ${latestBooking.train.trainName}
Train Number : ${latestBooking.train.trainNumber}
From : ${latestBooking.train.source}
To : ${latestBooking.train.destination}
Seat : ${latestBooking.seatNumber}
PNR : ${latestBooking.pnr}
Journey Date : ${latestBooking.journeyDate.toISOString().substring(0, 10)}
Status : ${latestBooking.bookingStatus}
`;
      }
    }

    // OPENROUTER XERO AI
    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "OpenRouter API key is not configured."
      });
    }

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.OPENROUTER_MODEL || "openrouter/free",
        messages: [
          {
            role: "system",
            content: `
You are XERO AI, the Railway Reservation Assistant.

IMPORTANT USER CONTEXT:

${userContext}

Use the user context when answering personal railway questions.

If the user's name is available, address the user by name when natural.

You are XERO AI for this Railway Reservation Portal.

Answer railway-related questions clearly.

Do not invent booking information.

Keep answers short, friendly and helpful.

Always reply in simple English.
`
          },
          {
            role: "user",
            content: message
          }
        ],
        stream: false,
        temperature: 0.3,
        max_tokens: 300
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://nexrailxeros.vercel.app",
          "X-OpenRouter-Title": "XERO.22"
        },
        timeout: 60000
      }
    );

    const aiReply = response.data?.choices?.[0]?.message?.content;

    if (!aiReply || typeof aiReply !== "string") {
      console.error("XERO AI EMPTY OPENROUTER RESPONSE:", response.data);

      return res.status(502).json({
        success: false,
        message: "AI could not generate a response. Please try again."
      });
    }

    return res.json({
      success: true,
      reply: aiReply.trim()
    });

  } catch (error) {
    console.log(
      "XERO AI ERROR:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,
      message: "AI Server Error"
    });
  }
};
