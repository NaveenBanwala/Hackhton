import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./Api/axiosConfig.jsx";

export default function LoginPage() {
  const [role, setRole] = useState("NGO");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/login", {
        ...formData,
        role,
      });
      localStorage.setItem("token", response.data.token); // save JWT token
      setMessage("Login successful!");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl">
        {/* Left Side */}
        <div className="text-white max-w-md">
          <h1 className="text-3xl font-bold mb-3">
            Welcome Back to <span className="text-green-400">FoodHelp</span>
          </h1>
          <p className="text-gray-300 mb-6">
            Log in to continue your journey with NGOs and Helpers.  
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

          {/* Login Form */}
          <form className="grid grid-cols-1 gap-4" onSubmit={handleLogin}>
            <div>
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
            <div>
              <label className="block mb-1">{role} Password *</label>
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
            <div className="flex justify-between items-center text-sm text-gray-400">
              <a href="#" className="hover:text-green-400">Forgot Password?</a>
            </div>
            <div className="mt-4">
              <button type="submit" className="w-full py-3 bg-green-600 hover:bg-green-500 rounded-lg text-white font-bold">
                Login as {role}
              </button>
            </div>
          </form>
          {message && <p className="mt-3 text-sm text-red-400">{message}</p>}

          <p className="text-gray-400 text-sm mt-4">
            Don't have an account?{" "}
            <button onClick={() => navigate("/signup")} className="text-green-400 hover:underline">
              Sign up
            </button>
          </p>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Helping with food"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

