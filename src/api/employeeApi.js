import axios from "axios";

const BASE_URL = "https://employee-react.onrender.com/emp";

const api = axios.create({
  baseURL: BASE_URL,
});

// 🔒 Add token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `${token}`;
  }
  return config;
});

// 🐛 Log errors clearly
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);

export const registerUser = (data) => api.post("/register", data);
export const loginUser = (data) => api.post("/login", data);
export const addDepartment = (data) => api.post("/add-department", data);
export const getDepartments = () => api.get("/departments");
export const getDepartment = (id) => api.get(`/department/${id}`);
export const deleteDepartment = (id) => api.delete(`/delete-department/${id}`);
