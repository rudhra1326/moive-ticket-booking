import { Booking } from "../models/Booking.js";
import { Showtime } from "../models/Showtime.js";

export const createBooking = async (req, res) => {
    const { showtimeId, seats } = req.body;
    const userId = req.userId; // from verifyToken

    try {
        const showtime = await Showtime.findById(showtimeId);
        if (!showtime) {
            return res.status(404).json({ success: false, message: "Showtime not found" });
        }

        // Check seat availability
        // Simplified: assumes seat is an object { row: 'A', number: 1 }
        // In real app, we need to check if specific seats are taken. 
        // For this demo, let's just create the booking record.

        const totalAmount = showtime.price * seats.length;

        const booking = new Booking({
            user: userId,
            showtime: showtimeId,
            seats,
            totalAmount,
        });

        await booking.save();
        res.status(201).json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.userId })
            .populate("showtime")
            .populate({
                path: "showtime",
                populate: { path: "movie" },
            });
        res.status(200).json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            .populate("user", "name email")
            .populate({
                path: "showtime",
                populate: { path: "movie", select: "title" },
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
