import { Movie } from "../models/Movie.js";

export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find({});
        res.status(200).json({ success: true, movies });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }
        res.status(200).json({ success: true, movie });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const createMovie = async (req, res) => {
    try {
        const movie = new Movie(req.body);
        await movie.save();
        res.status(201).json({ success: true, movie });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }
        res.status(200).json({ success: true, movie });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) {
            return res.status(404).json({ success: false, message: "Movie not found" });
        }
        res.status(200).json({ success: true, message: "Movie deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
