import mongoose from "mongoose";

const theaterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    facilities: [String],
}, { timestamps: true });

export const Theater = mongoose.model("Theater", theaterSchema);
