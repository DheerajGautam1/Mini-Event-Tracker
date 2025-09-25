import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import EventList from "../components/EventList"; // EventList component

const Home = () => {
  const { isAuthenticated, authUser } = useSelector((state) => state.auth);

  // agar login nahi hai to Login page pe bhej do
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center 
                    bg-gradient-to-tr from-indigo-800 via-purple-700 to-pink-600
                    text-white">
      {/* Welcome Message */}
      <div className="text-center py-8 px-4 w-full max-w-4xl 
                      bg-white/10 backdrop-blur-md rounded-2xl shadow-lg mt-10">
        <h1 className="text-3xl font-bold">
          Welcome, {authUser?.email || "User"} 👋
        </h1>
        <p className="mt-2 text-lg">Here are your events:</p>
      </div>

      {/* Event List */}
      <div className="mt-6 w-full max-w-5xl h-[500px] overflow-y-auto px-4">
        <EventList />
      </div>
    </div>
  );
};

export default Home;
