import axios from "axios";

// Create an axios instance
const api = axios.create({
  baseURL: "http://localhost:8080/api", // your Spring Boot backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add interceptor for JWT token (if needed later)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
