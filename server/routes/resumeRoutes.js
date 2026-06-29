import express from "express";
import { upload } from "../config/cloudinary.js";
import { analyzeResume } from "../controllers/resumeController.js";

const router = express.Router();

// Multer is now configured via Cloudinary

// POST /api/resume/upload
router.post("/upload", upload.single("resume"), analyzeResume);

export default router;
