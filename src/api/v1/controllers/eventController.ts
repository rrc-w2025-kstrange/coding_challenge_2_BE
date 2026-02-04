import { Request, Response } from "express";
import {
    getAllEvents,
    getEventById,
    getEventWithPopularity,
    createEvent,
    updateEvent,
    deleteEvent, 
} from "../services/eventService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const getAllEventsController = (req: Request, res: Response) => {
    const events = getAllEvents();
    res.status(HTTP_STATUS.OK).json({
        message: "Events retrieved",
        count: events.length,
        data: events,
    });
};

export const getEventByIdController = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const event = getEventById(id);

    if (!event) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Event not found",
        });
    }

    res.status(HTTP_STATUS.OK).json({
        message: "Event retrieved",
        data: event,
    });
};

export const getEventWithPopularityController = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const event = getEventById(id);

    if (!event) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Event not found",
        });
    }

    const popularityData = getEventWithPopularity(event);

    res.status(HTTP_STATUS.OK).json({
        message: "Event popularity calculated",
        data: popularityData,
    });
};

export const createEventController = (req: Request, res: Response) => {
    const { name, date, capacity } = req.body;

    if (!name || !date || capacity === undefined) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "Missing required field: name, date, or capacity",
        });
    }

    const newEvent = createEvent({ name, date, capacity });

    res.status(HTTP_STATUS.CREATED).json({
        message: "Event created",
        data: newEvent,
    });
};

export const updateEventController = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { name, date, capacity, registrationCount } = req.body;

    if (!id) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
             message: "Missing event ID" 
        });
    }

    try {
        const updatedEvent = updateEvent(id, {name, date, capacity, registrationCount});
        res.status(HTTP_STATUS.OK).json({
            message: "Event updated",
            data: updatedEvent
        });
    } catch (error: any) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ message: error.message });
    }
};


export const deleteEventController = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const result = deleteEvent(id);

    if (result === "Event not found") {
        return res.status(HTTP_STATUS.NOT_FOUND).json({ message: result });
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};
