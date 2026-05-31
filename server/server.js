import express from "express";
import cors from "cors";
import "dotenv/config";
import http from "http";
import app from "./configs/express.config.js";

const httpServer = http.createServer(app)

const HOST = "localhost"
const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, HOST, (err) => {
    if(!err) { 
        console.log(`Server running on PORT: ${PORT}`)
    }    
})
