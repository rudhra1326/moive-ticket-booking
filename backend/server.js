import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";

import movieRoutes from "./routes/movie.route.js";
import bookingRoutes from "./routes/booking.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // allows us to parse incoming requests:req.body
app.use(cookieParser()); // allows us to parse incoming cookies
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes); // <!-- id: movie-routes -->
app.use("/api/bookings", bookingRoutes); // <!-- id: booking-routes -->

if (process.env.NODE_ENV === "production") {
	console.log("Running in production mode");
}

app.listen(PORT, async () => {
	await connectDB();
	console.log("Server is running on port:", PORT);
});
