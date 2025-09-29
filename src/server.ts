import { config } from './config';
import userRoutes from './routes/userRoutes';
import express, { NextFunction, Request, Response } from 'express';

import logger from './utils/logger';
import { connectDB } from './utils/db';
import httpResponse from './utils/httpResponse';

const app = express();

// Middleware
app.use(express.json());

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

// db connection
(async () => {
    try {
        await connectDB();
    } catch (err) {
        logger.error('Failed to connect to DB, exiting...');
        process.exit(1);
    }
})();

// Test route
app.get('/', (req: Request, res: Response) => {
    return httpResponse.send(res, "Hello from Node.js with TypeScript and Mongoose!");
});

// api routes for user
app.use('/api', userRoutes);

// Start server
app.listen(config.PORT, () => {
    logger.info(`🚀 Server is running on http://localhost:${config.PORT}`);
});
