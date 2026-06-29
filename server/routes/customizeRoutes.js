import express from "express";
import { upload } from "../config/cloudinary.js";
import { customizeResume } from "../controllers/customizeResumeController.js";
const router = express.Router();

// Multer is now configured via Cloudinary

router.post('/',  upload.single("resume"), customizeResume);

export default router;