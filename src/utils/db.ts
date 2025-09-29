import logger from "./logger";
import mongoose from "mongoose";
import { config } from "../config";

export const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect(config.DB_URI);
        logger.info("✅ Connected to MongoDB successfully!");
    } catch (error: any) {
        logger.error(`❌ Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};
