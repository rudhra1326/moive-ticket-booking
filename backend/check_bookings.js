import mongoose from "mongoose";
import dotenv from "dotenv";
import { Booking } from "./models/Booking.js";
import { User } from "./models/User.js";
import { Showtime } from "./models/Showtime.js";

dotenv.config();

const checkBookings = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB...");

        const count = await Booking.countDocuments();
        console.log(`Total Bookings: ${count}`);

        const bookings = await Booking.find({});
        console.log("Bookings:", JSON.stringify(bookings, null, 2));

        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
}

checkBookings();
