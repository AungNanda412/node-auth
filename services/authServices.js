import mongoose from "mongoose";
import { User } from "../models/User.js";

export const signupService = async (email, password) => {
    
    const user = await User.create({ email, password });

    return user;

};
