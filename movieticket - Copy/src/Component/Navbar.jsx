import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function handleLogout() {
    // Reset user data
    setUser({ userName: "", email: ""});
    // Redirect to login page
    navigate("/");
  }

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      {/* Left side - Logged in user */}
      <div className="text-xl font-semibold">
        {user.userName ? `Welcome, ${user.userName}` : "Guest"}
        
      </div>

      {/* Center - Booking name */}
      <div className="text-lg font-medium">
        My Bookings
      </div>

      {/* Right side - Logout button */}
      <button
        onClick={handleLogout}
        className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
      >
        Logout
      </button>
    </nav>
  );
}
