import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    duration: {
        type: Number, // in minutes
        required: true,
    },
    genre: {
        type: [String],
        required: true,
    },
    posterUrl: {
        type: String,
        required: true,
    },
    releaseDate: {
        type: Date,
        required: true,
    },
    rating: {
        type: Number,
        default: 0,
    }
}, { timestamps: true });

export const Movie = mongoose.model("Movie", movieSchema);
