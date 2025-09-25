import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEvent } from "../store/Slice/eventSlice.js";
import { Loader2, Calendar, MapPin, FileText, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const CreateEvent = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.event);

  const [formData, setFormData] = useState({
    title: "",
    datetime: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { title, datetime, location } = formData;

    if (!title || !datetime || !location) {
      toast.error("Please fill all required fields (title, datetime, location).");
      return;
    }

    dispatch(createEvent(formData));

    setFormData({ title: "", datetime: "", location: "", description: "" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 p-4">
      
      {/* Back to Home */}
      <div className="self-start mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white font-semibold hover:opacity-80 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </Link>
      </div>

      {/* Form Card */}
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-full max-w-lg border border-white/20 hover:shadow-purple-400 transition duration-300">
        <h1 className="text-4xl font-bold text-white text-center mb-6">
          Create New Event 🚀
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div className="flex items-center bg-white/20 p-4 rounded-xl focus-within:ring-2 focus-within:ring-purple-400 transition">
            <Calendar className="text-white mr-3" />
            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white placeholder-gray-300"
            />
          </div>

          {/* Datetime */}
          <div className="flex items-center bg-white/20 p-4 rounded-xl focus-within:ring-2 focus-within:ring-purple-400 transition">
            <Calendar className="text-white mr-3" />
            <input
              type="datetime-local"
              name="datetime"
              value={formData.datetime}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white placeholder-gray-300"
            />
          </div>

          {/* Location */}
          <div className="flex items-center bg-white/20 p-4 rounded-xl focus-within:ring-2 focus-within:ring-purple-400 transition">
            <MapPin className="text-white mr-3" />
            <input
              type="text"
              name="location"
              placeholder="Event Location"
              value={formData.location}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white placeholder-gray-300"
            />
          </div>

          {/* Description */}
          <div className="flex items-start bg-white/20 p-4 rounded-xl focus-within:ring-2 focus-within:ring-purple-400 transition">
            <FileText className="text-white mr-3 mt-1" />
            <textarea
              name="description"
              placeholder="Event Description (optional)"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white placeholder-gray-300 resize-none"
              rows={4}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-xl transition duration-200 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
