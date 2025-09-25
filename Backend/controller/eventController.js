import { catchAsyncErrors } from "../midleware/catchAsyncError.js";
import { Event } from "../models/EventSchema.js";

//Create a new Event
export const createEvent = catchAsyncErrors(async (req, res, next) => {
    const { title, datetime, location, description } = req.body;
    if (!title || !datetime || !location) {
        return res.status(400).json({
            success: false,
            message: "Please provide all required fields (title, datetime, location).",
        })
        
    }

    const event = await Event.create({
        user: req.user._id,
        title,
        datetime,
        location,
        description
    });

    res.status(201).json({
        success: true,
        event,
        message: "Event created successfully",
    });
})

/**
 * Get all events for the logged-in user
 * Optional filter: upcoming / past
 */
export const getEvents = catchAsyncErrors(async (req, res, next) => {
    const filter = req.query.filter; // 'upcoming' or 'past'
    let query = { user: req.user._id };
    //filter
    if (filter === 'upcoming') {
        query.datetime = { $gte: new Date() };
    } else if (filter === 'past') {
        query.datetime = { $lt: new Date() };
    }

    const events = await Event.find(query).sort({ datetime: 1 });
    res.status(200).json({
        success: true,
        events,
    })
});

//delete event
export const deleteEvent = catchAsyncErrors(async (req, res, next) => {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    if (!event) {
        return res.status(404).json({
            success: false,
            message: "Event not found",
        })
    }

    // Only owner can delete
    if (event.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            success: false,
            message: "You can delete only your own events",
        })
    }

    await Event.deleteOne({ _id: eventId });
    res.status(200).json({
        success: true,
        message: "Event deleted successfully",
    });
})
