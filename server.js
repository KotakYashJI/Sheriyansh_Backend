import app from "./src/app.js";
import { connectdb } from "./src/config/db.js";
import { configDotenv } from "dotenv";
import logger from "./src/logger/logger.js";

configDotenv();

const port = 5000;

connectdb();

app.listen(port,()=>{
    logger.info(`server is running on port ${port}`);
})