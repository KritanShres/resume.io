import imagekit from "../configs/imagekit.config.js";
import Resume from "../models/resume.model.js";
import fs from "fs";

export const createResume = async (req, res, next) => { 
    try {
        const userId = req.userId;
        const {title} = req.body;

        const newResume = await Resume.create({userId, title})

        res.status(201).json({
            message: "Resume Created Successfully",
            resume: newResume
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const deleteResume = async (req, res, next) => { 
    try {
        const userId = req.userId
        const {resumeId} = req.params

        await Resume.findOneAndDelete({userId, _id: resumeId})

        return res.status(201).json({ 
            message: "Resume deleted successfully"
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const getResumeById = async (req, res, next) => {
    try {
        const userId = req.userId
        const {resumeId} = req. params

        const resume = await Resume.findOne({userId, _id: resumeId})

        if(!resume){ 
            return res.status(404).json({
                message: "No resume found"
            })
        }

        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;

        return res.status(200).json({resume})
    } catch (error) {
        console.log(error);
        next(error)
    }
}

export const getResumeByPublic = async (req, res, next) => { 
    try {
        const {resumeId} = req.params;

        const resume = await Resume.findOne({public: true, _id: resumeId})

        if(!resume){
            return res.status(404).json({
                message: "Resume not found."
            })
        }
    } catch (error) {
        console.log(error)
        next(error) 
    }
}

export const updateResume = async (req, res, next) => {
    try {
        const userId = req.userId;
        const {resumeId, removeBackground} = req.body;
        const image = req.file;
        
        const resumeData = JSON.parse(req.body.resumeData)
        let resumeDataCopy = JSON.parse(JSON.stringify(resumeData))

        if(image) { 
            const imageBufferData = fs.createReadStream(image.path)
            const response = await imagekit.files.upload({
                file: imageBufferData,
                fileName: 'resume.png',
                folder: "user-resumes",
                transformation: {
                    pre: 'w-300, h-300, fo-face, z-0.75' + (removeBackground ? ',e-bgremove' : '')
                }
            })

            resumeDataCopy.personal_info.image = response.url
        }

        const resume = await Resume.findOneAndUpdate({userId, _id: resumeId}, resumeDataCopy, {new: true})
        return res.status(200).json({
            message: "Saved successfully",
            resume
        })
        
    } catch (error) {
        console.log(error);
        next(error)
    }
}