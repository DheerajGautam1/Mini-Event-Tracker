import express from "express";
import { createEvent, deleteEvent, getEvents } from "../controller/eventController.js";
import { isAuthenticated } from "../midleware/authMidleware.js";

const router = express.Router();

router.post("/create", isAuthenticated, createEvent);
router.get("/events", isAuthenticated, getEvents);
router.delete("/delete/:id", isAuthenticated, deleteEvent);

export default router;
