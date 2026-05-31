import express from "express";
import { MongooseError } from "mongoose";
import cors from "cors";
import "./mongodb.config.js";
import userRouter from "../routes/user.routes.js";
import resumeRouter from "../routes/resume.route.js";
import aiRouter from "../routes/ai.route.js";
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json({limit: "2mb"}))
app.use(cors({ 
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(cookieParser())
app.use('/api/users', userRouter)
app.use('/api/resumes', resumeRouter)
app.use('/api/ai', aiRouter)

app.use((req,res,next) => {
    next({
        message: "Not found",
        code: 404,
        status: 'NOT_FOUND'
    })
})

app.use((error, req, res, next) => {
    console.log(error);
    let code = error.code ?? 500;
    let details = error.details ?? error.detail ?? null;
    let msg = error.message ?? "App server error" 
    let status = error.status ?? "APP_ERR" 
    
    if(error.name === "MongoServerError"){ 
        if(+error.code === 11000) { 
            code = 400;
            detials = {};
            msg = "Validation Failed"
            status = "VALIDATION_FAILED"
            Object.keys(error.keyPattern).map((field) => {
                details[field] = `${field} should be unique`
            })
        }
    }

    res.status(code).json({
        error:details,
        message: msg,
        status: code
    })
})

export default app;