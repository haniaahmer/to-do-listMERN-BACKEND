import axios from "axios";

const BASE_URL = "http://localhost:8000/api/todos";

// Create an axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all todos
export const getTodos = async () => {
  const response = await api.get("/get");
  return response.data;
};

// Add a new todo
export const addTodo = async (text) => {
  const response = await api.post("/add", { text });
  return response.data;
};

// Toggle todo completion
export const toggleTodo = async (id) => {
  const response = await api.patch(`/${id}/toggle`);
  return response.data;
};

// Delete a todo
export const deleteTodo = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
