import transporter from "../config/smtp.js"
import logger from "../logger/logger.js";

export const sendmail = async ({ to, subject, text, html }) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
            html
        });
        logger.info(`Email Sent Successfully`)
    } catch (err) {
        logger.error('Error Sending Email',err);
    }
}