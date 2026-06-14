import mongoose from "mongoose";
import envconfig from '../config/env.config.js';
const { database } = envconfig;
export const dbconnection = async () => {
    try {
        await mongoose.connect(database.MONGO_URI ?? 'mongodb://localhost:27017/socialapp');
        console.log('Database connected successfully');
    }
    catch (error) {
        console.error('Database connection error:', error);
    }
};
//# sourceMappingURL=db.connection.js.map