import axios from "axios";

const api = axios.create({
  baseURL: (import.meta.env.VITE_BASE_URL || "http://localhost:4000") + "/api",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    //Axios Interceptors-> are functions that run automatically before a request is sent or after a response is received.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;