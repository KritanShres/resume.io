import express from "express";
import { getUserById, getUserResumes, login, logout, register } from "../controllers/user.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login)
userRouter.get('/data', verifyToken, getUserById);
userRouter.get('/resumes', verifyToken, getUserResumes)
userRouter.post('/logout', logout)

export default userRouter;