import axios from "axios";

const api = axios.create({
  // Use relative base URL so Vite dev server proxy (configured in vite.config.ts)
  // will forward API calls to the backend during development and avoid CORS.
  baseURL: "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token.trim()}`;
  }
  return config;
});

export default api;
