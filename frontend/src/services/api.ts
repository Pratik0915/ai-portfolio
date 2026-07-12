import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-portfolio-backend-u1nw.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;