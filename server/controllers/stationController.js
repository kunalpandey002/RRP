import Station from "../models/Station.js";

// Add Station
export const addStation = async (req, res) => {
  try {

    const {
      stationCode,
      stationName,
      city,
      state,
      zone
    } = req.body;

    if (
      !stationCode ||
      !stationName ||
      !city ||
      !state ||
      !zone
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields"
      });
    }

    const exists = await Station.findOne({ stationCode });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Station already exists"
      });
    }

    const station = await Station.create({
      stationCode,
      stationName,
      city,
      state,
      zone
    });

    res.status(201).json({
      success: true,
      message: "Station Added Successfully",
      station
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

// Get All Stations
export const getAllStations = async (req, res) => {

  try {

    const stations = await Station.find().sort({
      stationName: 1
    });

    res.status(200).json({
      success: true,
      count: stations.length,
      stations
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};