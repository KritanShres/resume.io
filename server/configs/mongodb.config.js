import mongoose from "mongoose";

(async() => { 
    try {
        await mongoose.connect(process.env.MONGODB_URI, { 
            dbName: "resumeio",
            autoCreate: true,
            autoIndex: true
        })
        console.log("MongoDB connmected successfully")
    } catch (error) {
        console.log(error)
        console.log("Mongo server connection error....")
        throw { 
            code: 500,
            message: "Mongodb server connection failed...",
            status: "MONGO_CONNECTION_ERR"
        }
    }
})()