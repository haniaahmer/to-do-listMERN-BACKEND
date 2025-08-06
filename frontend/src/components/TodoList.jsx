import React, { useEffect, useState } from "react";
import {
  getTodos,
  addTodo as addTodoApi,
  toggleTodo as toggleTodoApi,
  deleteTodo as deleteTodoApi,
} from "../services/todoapi";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed

  // Fetch todos on load
  useEffect(() => {
    const fetchData = async () => {
      const todos = await getTodos();
      setTasks(todos);
    };
    fetchData();
  }, []);

  const addTask = async () => {
    if (!input.trim()) return;
    const newTask = await addTodoApi(input);
    setTasks((prev) => [newTask, ...prev]);
    setInput("");
  };

  const deleteTask = async (id) => {
    await deleteTodoApi(id);
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const toggleTask = async (id) => {
    const updatedTask = await toggleTodoApi(id);
    setTasks((prev) =>
      prev.map((task) => (task._id === id ? updatedTask : task))
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-md">
      <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>

      {/* Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded px-3 py-2 outline-none"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button
          onClick={addTask}
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div className="flex justify-center gap-3 mb-4">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            className={`px-3 py-1 rounded ${
              filter === f
                ? "bg-indigo-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        {filteredTasks.length === 0 ? (
          <li className="text-center text-gray-500">No tasks found</li>
        ) : (
          filteredTasks.map((task) => (
            <li
              key={task._id}
              className="flex items-center bg-gray-100 p-2 rounded justify-between"
            >
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task._id)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span
                  className={`cursor-pointer ${
                    task.completed ? "line-through text-gray-500" : ""
                  }`}
                  onClick={() => toggleTask(task._id)}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task._id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoList;
