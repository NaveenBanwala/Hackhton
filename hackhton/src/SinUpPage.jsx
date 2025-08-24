import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./Api/axiosConfig";

export default function SignupPage() {
  const [role, setRole] = useState("NGO");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await api.post("/auth/register", {
        ...formData,
        role,
      });
      setMessage("Signup successful! Please log in.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Signup failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl">
        {/* Left Side */}
        <div className="text-white max-w-md">
          <h1 className="text-3xl font-bold mb-3">
            Join the mission with <span className="text-green-400">FoodHelp</span>
          </h1>
          <p className="text-gray-300 mb-6">
            Connect NGOs with Helpers to bring food to those in need.  
            <span className="italic text-green-400"> Together, we can fight hunger.</span>
          </p>

          {/* Role Switch */}
          <div className="flex mb-6">
            <button
              type="button"
              className={`px-6 py-2 rounded-l-lg ${role === "NGO" ? "bg-green-600 text-white" : "bg-gray-700 text-gray-300"}`}
              onClick={() => setRole("NGO")}
            >
              NGOs
            </button>
            <button
              type="button"
              className={`px-6 py-2 rounded-r-lg ${role === "Helper" ? "bg-green-600 text-white" : "bg-gray-700 text-gray-300"}`}
              onClick={() => setRole("Helper")}
            >
              Helper
            </button>
          </div>

          {/* Signup Form */}
          <form className="grid grid-cols-2 gap-4" onSubmit={handleSignup}>
            <div className="col-span-1">
              <label className="block mb-1">{role} First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder={`Enter ${role} first name`}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div className="col-span-1">
              <label className="block mb-1">{role} Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder={`Enter ${role} last name`}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div className="col-span-2">
              <label className="block mb-1">{role} Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={`Enter ${role} email`}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div className="col-span-1">
              <label className="block mb-1">Create {role} Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={`Enter ${role} password`}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div className="col-span-1">
              <label className="block mb-1">Confirm {role} Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder={`Confirm ${role} password`}
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div className="col-span-2 mt-4">
              <button type="submit" className="w-full py-3 bg-green-600 hover:bg-green-500 rounded-lg text-white font-bold">
                Sign Up as {role}
              </button>
            </div>
          </form>
          {message && <p className="mt-3 text-sm text-red-400">{message}</p>}

          <p className="text-gray-400 text-sm mt-4">
            Already have an account?{" "}
            <button onClick={() => navigate("/login")} className="text-green-400 hover:underline">
              Log in
            </button>
          </p>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1603570419872-17f96a02a0da"
            alt="Sending food to needy people"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
