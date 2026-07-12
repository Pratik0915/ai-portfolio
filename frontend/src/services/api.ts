import axios from "axios";

const api = axios.create({
  baseURL: "https://YOUR-RENDER-BACKEND-URL.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;