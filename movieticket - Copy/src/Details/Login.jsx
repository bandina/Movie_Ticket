import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ user, setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  // Pre-fill login form with registered details
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.userName || "",
        email: user.email || "",
        password: user.password || ""
      });
    }
  }, [user]);

  function handleSubmit(e) {
    e.preventDefault();

    // Validation: check against registered details
    if (
      formData.username === user.userName &&
      formData.email === user.email &&
      formData.password === user.password
    ) {
      setUser({ ...user, userName: formData.username });
      navigate("/home"); // go to Home after login
    } else {
      setError("Invalid credentials. Please try again.");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-400 to-blue-500">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg space-y-4"
      >
        <h1 className="text-3xl font-bold text-center text-green-600">Login</h1>
        
        {error && (
          <p className="text-red-600 text-center font-semibold">{error}</p>
        )}

        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-green-500"
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-green-500"
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => navigate("/register")}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Go to Register
        </button>
      </form>
    </div>
  );
}



