
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User } from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB...");

        const email = "admin@store.com";
        const password = "admin123";
        const name = "Admin User";

        let user = await User.findOne({ email });

        if (user) {
            console.log("User already exists. Updating role to admin...");
            user.role = "admin";
            await user.save();
            console.log("User role updated successfully.");
        } else {
            console.log("Creating new admin user...");
            const hashedPassword = await bcrypt.hash(password, 10);
            user = new User({
                email,
                password: hashedPassword,
                name,
                role: "admin"
            });
            await user.save();
            console.log("Admin user created successfully.");
        }

        console.log("\nAdmin Credentials:");
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);

        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

createAdmin();
