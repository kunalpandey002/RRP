import express from "express";
import dotenv from "dotenv";
import cors from "cors";


// dotenv.config({path:"./.env"});

dotenv.config();/

console.log(
  "OPENROUTER_API_KEY STATUS:",
  process.env.OPENROUTER_API_KEY ? "LOADED" : "MISSING"
);

console.log(
  "OPENROUTER_MODEL:",
  process.env.OPENROUTER_MODEL || "openrouter/free"
);
import connectDB from "./config/database.js";
import routes from "./routes/index.js";
import authRoutes from "./routes/authRoutes.js";
import trainRoutes from "./routes/trainRoutes.js";
import stationRoutes from "./routes/stationRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import aiRoutes from"./routes/aiRoutes.js";




// console.log("OPENROUTER KEY:",process.env.OPENROUTER_API_KEY);
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);
app.use("/api/auth", authRoutes);
app.use("/api/train", trainRoutes);
app.use("/api/station", stationRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/ai",aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running On http://localhost:${PORT}`);
});