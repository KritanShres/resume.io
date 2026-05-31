import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import Resume from "../models/resume.model.js";

// /api/users/register
export const register = async (req, res, next) => { 
    try {
        const {name, email, password} = req.body;

        if(!name || !email || !password){ 
            return res.status(400).json({ 
                message: "Missing required field."
            })
        }

        const user = await User.findOne({email})
        if(user){ 
            return res.status(400).json({
                message: 'User already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({ 
            name, email,
            password: hashedPassword
        })

        generateTokenAndSetCookie(res, newUser._id)

        res.status(201).json({ 
            success: true,
            message: 'Register Success',
            user: { 
                ...newUser._doc,
                password: undefined 
            }
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const login = async (req, res, next) => { 
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email})
        if(!user){ 
            return res.status(400).json({
                message: "Invalid Credentials."
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){ 
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials."
            })
        }

        generateTokenAndSetCookie(res, user._id)

        user.lastLogin = Date.now()

        await user.save()

        res.status(201).json({
            success: true,
            message: "Logged In successfully",
            user: {
                ...user._doc,
                password: undefined
            }
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const getUserById = async (req, res, next) => { 
  try {
    const user = await User.findById(req.userId)
    if (!user) { 
      return res.status(404).json({ message: "User not found." })
    }

    return res.status(200).json({
      success: true,
      user: { ...user._doc, password: undefined }
    })
  } catch (error) {
    next(error)
  }
}

export const logout = async (req, res) =>{ 
    res.clearCookie("jwtToken");
    res.status(200).json({ 
        success: true,
        message: "User logged out"
    })
}

// controller to get users resumes
export const getUserResumes = async(req, res, next) => {
    try {
        const userId = req.userId;

        const resumes = await Resume.find({userId})
        return res.status(200).json({
            resumes
        })
    } catch (error) {
        console.log(error)
        next(error)
    }
}