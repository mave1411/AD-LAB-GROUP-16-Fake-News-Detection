import express from "express";
import { detectNews } from "../controllers/detectController.js";

const router = express.Router();

router.post("/detect", detectNews);

export default router;