// import express from"express";
// import{chatWithAI}from"../controllers/aiController.js";

// const router=express.Router();

// router.post("/chat",chatWithAI);

// export default router;

import express from "express";
// import optionalAuthMiddleware from "../middleware/optionalAuthMiddleware.js";
import { chatWithAI } from "../controllers/aiController.js";

const router = express.Router();

router.post("/chat", chatWithAI);

export default router;