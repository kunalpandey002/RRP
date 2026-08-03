import express from "express";

import {
  addStation,
  getAllStations
} from "../controllers/stationController.js";

const router = express.Router();

router.post("/add", addStation);

router.get("/all", getAllStations);

export default router;