import Train from "../models/Train.js";

export const addTrain = async (req, res) => {
  try {

    const {
      trainNumber,
      trainName,
      source,
      destination,
      departureTime,
      arrivalTime,
      totalSeats,
      availableSeats,
      fare,
      trainType
    } = req.body;

    if (
      !trainNumber ||
      !trainName ||
      !source ||
      !destination ||
      !departureTime ||
      !arrivalTime ||
      !totalSeats ||
      !availableSeats ||
      !fare
    ) {
      return res.status(400).json({
        success: false,
        message: "Please Fill All Fields"
      });
    }

    const existingTrain = await Train.findOne({ trainNumber });

    if (existingTrain) {
      return res.status(400).json({
        success: false,
        message: "Train Already Exists"
      });
    }

    const train = await Train.create({
      trainNumber,
      trainName,
      source,
      destination,
      departureTime,
      arrivalTime,
      totalSeats,
      availableSeats,
      fare,
      trainType
    });

    res.status(201).json({
      success: true,
      message: "Train Added Successfully",
      train
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};
export const getAllTrains = async (req, res) => {
  try {

    const trains = await Train.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: trains.length,
      trains,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};
export const getTrainById = async (req, res) => {

  try {

    const train = await Train.findById(req.params.id);

    if (!train) {
      return res.status(404).json({
        success: false,
        message: "Train Not Found",
      });
    }

    res.status(200).json({
      success: true,
      train,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};
export const searchTrain = async (req, res) => {

  try {

    const { source, destination } = req.query;

    const trains = await Train.find({
      source: new RegExp(source, "i"),
      destination: new RegExp(destination, "i"),
    });

    res.status(200).json({
      success: true,
      count: trains.length,
      trains,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};
export const deleteTrain = async (req, res) => {

  try {

    const train = await Train.findById(req.params.id);

    if (!train) {
      return res.status(404).json({
        success: false,
        message: "Train Not Found",
      });
    }

    await train.deleteOne();

    res.status(200).json({
      success: true,
      message: "Train Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};