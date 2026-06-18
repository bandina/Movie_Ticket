
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ setUser }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    firstname: "",
    lastname: ""
  });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Save all details into App state
    setUser({
      userName: formData.username,
      email: formData.email,
      password: formData.password,
      firstname: formData.firstname,
      lastname: formData.lastname
    });
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg space-y-4"
      >
        <h2 className="text-3xl font-bold text-center text-blue-600">Register</h2>
        <input type="text" placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
        <input type="email" placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
        <input type="password" placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
        <input type="text" placeholder="First Name"
          value={formData.firstname}
          onChange={(e) => setFormData({ ...formData, firstname: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
        <input type="text" placeholder="Last Name"
          value={formData.lastname}
          onChange={(e) => setFormData({ ...formData, lastname: e.target.value })}
          required
          className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Register
        </button>
         <button
          type="button"
          onClick={() => navigate("/")}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Go to Login
        </button>
      </form>
    </div>
  );
}

export default Register;







