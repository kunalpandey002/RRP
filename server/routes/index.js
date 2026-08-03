import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚆 Railway Reservation Portal API Running..."
  });
});

export default router;