import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios.js";
import { toast } from "react-toastify";

const eventSlice = createSlice({
  name: "event",
  initialState: {
    loading: false,
    events: [],
    error: null,
    message: null,
  },
  reducers: {
    createEventRequest(state) {
      state.loading = true;
      state.error = null;
    },
    createEventSuccess(state, action) {
      state.loading = false;
      state.events.push(action.payload);
      state.message = "Event created successfully";
      state.error = null;
    },
    createEventFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    getEventsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    getEventsSuccess(state, action) {
      state.loading = false;
      state.events = action.payload;
      state.error = null;
    },
    getEventsFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    deleteEventRequest(state) {
      state.loading = true;
      state.error = null;
    },
    deleteEventSuccess(state, action) {
      state.loading = false;
      state.events = state.events.filter((e) => e._id !== action.payload);
      state.message = "Event deleted successfully";
      state.error = null;
    },
    deleteEventFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    clearEventErrors(state) {
      state.error = null;
    },
  },
});

// ===================== Async Actions =====================

// Create Event
export const createEvent = (eventData) => async (dispatch) => {
  dispatch(eventSlice.actions.createEventRequest());
  try {
    const { data } = await axiosInstance.post("/event/create", eventData, {
      withCredentials: true,
    });
    toast.success(data.message || "Event created successfully");
    dispatch(eventSlice.actions.createEventSuccess(data.event));
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to create event");
    dispatch(
      eventSlice.actions.createEventFailed(
        error.response?.data?.message || "Failed to create event"
      )
    );
  }
};

// Get all Events (optional filter: 'upcoming' / 'past')
export const getEvents = (filter) => async (dispatch) => {
  dispatch(eventSlice.actions.getEventsRequest());
  try {
    const { data } = await axiosInstance.get(`/event/events?filter=${filter || ""}`, {
      withCredentials: true,
    });
    dispatch(eventSlice.actions.getEventsSuccess(data.events));
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch events");
    dispatch(
      eventSlice.actions.getEventsFailed(
        error.response?.data?.message || "Failed to fetch events"
      )
    );
  }
};

// Delete Event
export const deleteEvent = (eventId) => async (dispatch) => {
  dispatch(eventSlice.actions.deleteEventRequest());
  try {
    const { data } = await axiosInstance.delete(`/event/delete/${eventId}`, {
      withCredentials: true,
    });
    toast.success(data.message || "Event deleted successfully");
    dispatch(eventSlice.actions.deleteEventSuccess(eventId));
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to delete event");
    dispatch(
      eventSlice.actions.deleteEventFailed(
        error.response?.data?.message || "Failed to delete event"
      )
    );
  }
};

export const clearAllEventErrors = () => (dispatch) => {
  dispatch(eventSlice.actions.clearEventErrors());
};

export default eventSlice.reducer;
