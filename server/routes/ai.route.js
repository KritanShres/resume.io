import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, uploadResumeAi } from "../controllers/ai.controller.js";

const aiRouter = express.Router();

aiRouter.post('/enhanced-pro-sum', verifyToken, enhanceProfessionalSummary)
aiRouter.post('/enhance-job-desc', verifyToken, enhanceJobDescription)
aiRouter.post('/upload-resume', verifyToken, uploadResumeAi)

export default aiRouter;