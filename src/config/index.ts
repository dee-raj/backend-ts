import dotenv from 'dotenv';
dotenv.config();

export const config = {
    DB_URI: process.env.DB_URI || 'mongodb://localhost:27017/demo',
    PORT : process.env.PORT || 3000,
};
