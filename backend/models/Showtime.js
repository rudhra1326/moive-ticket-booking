import mongoose from "mongoose";

const showtimeSchema = new mongoose.Schema({
    movie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
        required: true,
    },
    theater: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Theater",
        required: true,
    },
    startTime: {
        type: Date,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    seats: [{
        row: String,
        number: Number,
        isBooked: {
            type: Boolean,
            default: false,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        }
    }]
}, { timestamps: true });

export const Showtime = mongoose.model("Showtime", showtimeSchema);
