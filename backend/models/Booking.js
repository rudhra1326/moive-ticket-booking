import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    showtime: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Showtime",
        required: true,
    },
    seats: [{
        row: String,
        number: Number,
    }],
    totalAmount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "confirmed", "cancelled"],
        default: "confirmed",
    }
}, { timestamps: true });

export const Booking = mongoose.model("Booking", bookingSchema);
