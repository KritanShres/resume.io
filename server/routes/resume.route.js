import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { createResume, deleteResume, getResumeById, getResumeByPublic, updateResume } from '../controllers/resume.controller.js'
import upload from "../configs/multer.config.js";
const resumeRouter = express.Router();

resumeRouter.post('/create', verifyToken, createResume);
resumeRouter.put('/update', upload.single('image'), verifyToken, updateResume);
resumeRouter.delete('/delete/:resumeId', verifyToken, deleteResume)
resumeRouter.get('/get/:resumeId', verifyToken, getResumeById)
resumeRouter.get('/public/:resumeId', getResumeByPublic)

export default resumeRouter;