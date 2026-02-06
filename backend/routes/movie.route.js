import express from "express";
import { createMovie, deleteMovie, getMovieById, getMovies, updateMovie } from "../controllers/movie.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", verifyToken, verifyAdmin, createMovie);
router.put("/:id", verifyToken, verifyAdmin, updateMovie);
router.delete("/:id", verifyToken, verifyAdmin, deleteMovie);

export default router;
