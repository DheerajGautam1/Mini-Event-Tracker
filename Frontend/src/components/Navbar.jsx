import React from "react";
import { LogOut, CalendarDays, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logoutUser } from "../store/Slice/authSlice";

const Navbar = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
  };
 

  return (
    <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          {/* LEFT LOGO */}
          <div className="flex items-center gap-2.5">
            <Link
              to={"/"}
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <div className="w-9 h-9 rounded-lg bg-pink-100 flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-pink-600" />
              </div>
              <h1 className="text-lg font-bold text-gray-800">
                Mini Event Tracker
              </h1>
            </Link>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <>
                {/* Create New Event */}
                <Link
                  to="/create-event"
                  className="inline-flex items-center gap-2 px-5 py-1.5 rounded-md text-sm font-medium text-green-700 hover:bg-green-100 transition"
                >
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">Create New Event</span>
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 px-5 py-1.5 rounded-md text-sm font-medium text-red-700 hover:bg-red-100 transition"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
