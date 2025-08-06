import express from "express";
import { createEvent, getEvents, registerEvent } from "../controllers/eventController.js";

const router = express.Router();
router.post("/", createEvent);            // Admin create
router.get("/", getEvents);               // All events
router.post("/:id/register", registerEvent);  // Student register

export default router;
