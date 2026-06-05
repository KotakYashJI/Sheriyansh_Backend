import express from "express"
import cookieParser from "cookie-parser"
import userRoute from "../src/routes/user.route.js"

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", userRoute);

export default app;