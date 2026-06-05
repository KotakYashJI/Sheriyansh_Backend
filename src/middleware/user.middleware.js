import logger from "../logger/logger.js";
import jwt from "jsonwebtoken"
import { usermodel } from "../models/user.model.js";

export const userprotect = async(req,res,next)=>{
    try { 
        const token = req.cookies.token;
        if(!token){
            return res.status(400).json({
                message: "Invalid Token Please Login"
            })
        }
        const verifyuser = await jwt.verify(token,process.env.JWT_SECRET);
        const userexist = await usermodel.findOne({
            _id:verifyuser.id
        });
        if(!userexist){
            return res.status(400).json({
                message: "User Not Exist Please Login"
            })
        }
        req.user = userexist;
        next();
    } catch (err) {
        logger.error(err.message);
    }
}