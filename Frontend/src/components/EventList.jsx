import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getEvents, deleteEvent } from "../store/Slice/eventSlice.js";
import { Loader2, Trash2, Calendar, MapPin, FileText } from "lucide-react";
import { toast } from "react-toastify";

const EventList = () => {
  const dispatch = useDispatch();
  const { events, loading } = useSelector((state) => state.event);

  useEffect(() => {
    dispatch(getEvents()); // Fetch all events for logged-in user
  }, [dispatch]);

  const handleDelete = async (id) => {
    try {
      // Dispatch deleteEvent action
      await dispatch(deleteEvent(id));
      toast.success("Event deleted successfully!"); // Show success toast
    } catch (error) {
      toast.error("Failed to delete event"); // Show error toast
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Your Events
        </h1>

        {loading ? (
          <div className="flex justify-center mt-20">
            <Loader2 className="animate-spin text-white h-10 w-10" />
          </div>
        ) : events.length === 0 ? (
          <p className="text-center text-white/80 text-lg">
            You have not created any events yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/20 hover:scale-105 transform transition-all duration-300 relative"
              >
                <h2 className="text-xl font-semibold text-white mb-2 truncate">
                  {event.title}
                </h2>

                <div className="flex items-center text-white/90 mb-1">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(event.datetime).toLocaleString()}</span>
                </div>

                <div className="flex items-center text-white/90 mb-1">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{event.location}</span>
                </div>

                {event.description && (
                  <div className="flex items-start text-white/80 mb-2">
                    <FileText className="w-4 h-4 mr-2 mt-1" />
                    <p className="text-sm line-clamp-3">{event.description}</p>
                  </div>
                )}

                <button
                  onClick={() => handleDelete(event._id)}
                  className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition"
                  title="Delete Event"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
