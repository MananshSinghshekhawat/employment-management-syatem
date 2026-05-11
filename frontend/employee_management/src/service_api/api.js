import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const signupUser = (data) => API.post("/signup", data);
export const getAllUsers = () => API.get("/signup");
export const getUserById = (id) => API.get(`/signup/${id}`);
export const updateUser = (id, data) => API.put(`/signup/${id}`, data);
export const deleteUser = (id) => API.delete(`/signup/${id}`);

export const loginUser = (data) => API.post("/login", data);
export const logoutUser = (data) => API.post("/login/logout", data);
export const getLoginHistory = () => API.get("/login/history");

export const createEmployee = (data) => API.post("/employees", data);
export const getAllEmployees = () => API.get("/employees");
export const getEmployeeById = (id) => API.get(`/employees/${id}`);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);

export const createAttendance = (data) => API.post("/attendance", data);
export const getAllAttendance = () => API.get("/attendance");

export const createTask = (data) => API.post("/task", data);
export const getAllTasks = () => API.get("/task");
export const updateTask = (id, data) => API.put(`/task/${id}`, data);
export const deleteTask = (id) => API.delete(`/task/${id}`);

export const createLeaveRequest = (data) => API.post("/leave-requests", data);
export const getAllLeaveRequests = () => API.get("/leave-requests");
export const updateLeaveRequest = (id, data) => API.put(`/leave-requests/${id}`, data);
export const deleteLeaveRequest = (id) => API.delete(`/leave-requests/${id}`);

export const createHoliday = (data) => API.post("/holidays", data);
export const getAllHolidays = () => API.get("/holidays");
export const updateHoliday = (id, data) => API.put(`/holidays/${id}`, data);
export const deleteHoliday = (id) => API.delete(`/holidays/${id}`);

export default API;
