import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4000/api",
    withCredentials: true,   // send the httpOnly cookie on every request
});

export default api;