
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// GET all tasks
export const getTasks = async () => {
  const response = await API.get("/");
  //  console.log("GET API RESPONSE:", response.data);
  return response.data.tasks;
};

// CREATE task
export const createTask = async (taskData) => {
  const response = await API.post("/", taskData);
  return response.data.task;
};

// UPDATE task
export const updateTask = async (id, taskData) => {
  const response = await API.put(`/${id}`, taskData);
  return response.data.task;
};

// DELETE task
export const deleteTask = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};
