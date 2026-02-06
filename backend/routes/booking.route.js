import express from "express";
import { createBooking, getUserBookings, getAllBookings } from "../controllers/booking.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

router.post("/", verifyToken, createBooking);
router.get("/my-bookings", verifyToken, getUserBookings);
router.get("/all", verifyToken, verifyAdmin, getAllBookings);

export default router;
