import mongoose from "mongoose";
import logger from "../logger/logger.js"

export const connectdb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        logger.info("DB Connected");
    }
    catch(err){
        logger.error(err);
    }
}