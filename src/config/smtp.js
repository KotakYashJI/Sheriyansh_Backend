import nodemailer from "nodemailer"
import { configDotenv } from "dotenv"
import logger from "../logger/logger.js";

configDotenv();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        type: 'OAUTH2',
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN,
    }
});

transporter.verify((error, success) => {
    if (error) {
        logger.error(`error connecting mail to server ${error}`)
    }
    else {
        logger.info(`mail is connected to server`)
    }
})

export default transporter;