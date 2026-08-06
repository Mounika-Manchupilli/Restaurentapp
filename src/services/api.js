import axios from "axios";

const api = axios.create({
  baseURL: " https://restaurentbackend-p4jb.onrender.com",
});

export default api;