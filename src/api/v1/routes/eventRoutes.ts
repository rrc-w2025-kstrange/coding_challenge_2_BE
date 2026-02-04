import express, { Router } from "express";
import {
    getAllEventsController,
    getEventByIdController,
    getEventWithPopularityController,
    createEventController,
    updateEventController,
    deleteEventController
} from "../controllers/eventController";

const router: Router = express.Router();

router.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date(),
        version: "1.0.0"
    });
});

router.get("/events", getAllEventsController);
router.get("/events/:id/popularity", getEventWithPopularityController); 
router.get("/events/:id", getEventByIdController); 
router.post("/events", createEventController);
router.put("/events/:id", updateEventController);
router.delete("/events/:id", deleteEventController);

export default router;