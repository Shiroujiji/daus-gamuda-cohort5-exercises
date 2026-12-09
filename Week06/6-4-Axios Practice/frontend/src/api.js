import axios from "axios";

// One shared Axios instance: every request starts from this base URL.
// Change it with VITE_API_URL in a .env file if the backend runs elsewhere.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

export default api;
