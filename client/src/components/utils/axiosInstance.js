import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
  withCredentials: true, // important if using cookies
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;