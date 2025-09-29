import User from '../models/User';
import logger from '../utils/logger';
import { Request, Response } from 'express';
import httpResponse from '../utils/httpResponse';

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        // Check for duplicate
        const exists = await User.findOne({ email });
        if (exists) {
            return httpResponse.conflict(res, 'User already exists');
        }

        const user = new User({ name, email, password });
        await user.save();

        logger.info(`User created: ${user.email}`);
        return httpResponse.created(res, user, 'User created successfully');
    } catch (error: any) {
        logger.error(`Error in createUser: ${error.message}`);
        return httpResponse.internalServerError(res, error.message);
    }
};

export const getUsers = async (_req: Request, res: Response) => {
    try {
        const users = await User.find();
        return httpResponse.success(res, users, 'Users retrieved successfully');
    } catch (error: any) {
        logger.error(`Error in getUsers: ${error.message}`);
        return httpResponse.internalServerError(res, error.message);
    }
};
