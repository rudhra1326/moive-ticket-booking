
import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/User.js";

dotenv.config();

const listUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const users = await User.find({}, "name email role");
        console.log("\nExisting Users:");
        users.forEach(u => {
            console.log(`- ${u.name} (${u.email}) [${u.role}]`);
        });

        if (users.length === 0) {
            console.log("No users found.");
        }

        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

listUsers();
