import logger from "../logger/logger.js";
import jwt from "jsonwebtoken"
import { usermodel } from "../models/user.model.js"
import { sendmail } from "../services/mail.service.js";

const createtoken = async (userid) => {
    const token = await jwt.sign({
        id: userid
    }, process.env.JWT_SECRET);
    return token;
}

export const registeruser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const userexist = await usermodel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        })
        if (userexist) {
            return res.status(400).json({
                message: "User Already Exist"
            })
        }
        const newuser = await usermodel.create({
            username: username,
            email: email,
            password: password
        })
        const token = await createtoken(newuser._id);
        await sendmail({
            to: email,
            subject: `E-Commerece Login Email`,
            text: "Email Verification linke sent successfully",
            html: `
            <h1>Hello User </h1>
            <a href=${`http://192.168.29.161:5000/api/auth/verify/${token}`}>Please Verify</a>
            `
        })
        res.cookie("token", token);
        res.status(201).json({
            message: "User Register Successfully!"
        })
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const loginuser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const isuserexist = await usermodel.findOne({
            email: email
        }).select("+password");
        if (!isuserexist) {
            return res.status(400).json({
                message: "User Not Exist Please Register"
            })
        }
        const ismatch = await isuserexist.comparePassword(password);
        if (!ismatch) {
            return res.status(401).json({
                message: "Invalid Password"
            })
        }
        if (!isuserexist.isverified) {
            return res.status(401).json({
                message: "Please Verify Email First"
            })
        }
        const token = await createtoken(isuserexist._id);
        res.cookie("token", token);
        res.status(200).json({
            message: "User Login Successfully"
        })
    } catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
}

export const verifyuser = async (req, res) => {
    try {
        const token = req.params.token;
        if (!token) {
            return res.status(400).json({
                message: "Invalid Token"
            })
        }
        const verifytoken = await jwt.verify(token, process.env.JWT_SECRET);
        const user = await usermodel.findOne({
            _id: verifytoken.id
        });
        if (user.isverified) {
            return res.status(400).json({
                message: "You'r Already Verified"
            })
        }
        await usermodel.findOneAndUpdate(
            { _id: verifytoken.id },
            {
                $set: {
                    isverified: true
                }
            }
        )
        res.status(200).json({
            message: "User Verified Successfully !"
        })
    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}

export const userexist = async (req, res) => {
    try {
        const isuserexist = req.user;
        res.status(200).json({
            isuserexist
        })
    } catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
}

export const logoutuser = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            message: "User Logout Successfully"
        })
    } catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
}