import mongoose from "mongoose";

const trainSchema = new mongoose.Schema(
  {
    trainNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    trainName: {
      type: String,
      required: true,
      trim: true,
    },

    source: {
      type: String,
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    departureTime: {
      type: String,
      required: true,
    },

    arrivalTime: {
      type: String,
      required: true,
    },

    totalSeats: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      required: true,
    },

    fare: {
      type: Number,
      required: true,
    },

    trainType: {
      type: String,
      enum: [
        "Express",
        "Superfast",
        "Passenger",
        "Rajdhani",
        "Shatabdi",
        "Vande Bharat"
      ],
      default: "Express"
    },

    status: {
      type: String,
      enum: [
        "On Time",
        "Delayed",
        "Cancelled"
      ],
      default: "On Time"
    }
  },
  {
    timestamps: true,
  }
);

const Train = mongoose.model("Train", trainSchema);

export default Train;