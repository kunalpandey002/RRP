import express from "express";

import {
  addTrain,
  getAllTrains,
  getTrainById,
  searchTrain,
  deleteTrain,
} from "../controllers/trainController.js";
const router = express.Router();
router.post("/add", addTrain);
router.get("/all", getAllTrains);
router.get("/search", searchTrain);
router.get("/:id", getTrainById);
router.delete("/:id", deleteTrain);
export default router;