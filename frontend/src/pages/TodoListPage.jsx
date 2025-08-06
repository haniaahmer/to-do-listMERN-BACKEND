import React from "react";
import TodoList from "../components/TodoList";

const TodoListPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 flex flex-col items-center justify-center px-4 py-8">
      {/* Page Title */}
      <header className="mb-6 text-center">
        <h1 className="text-4xl font-extrabold text-indigo-800 drop-shadow">
          My To-Do List
        </h1>
        <p className="text-gray-600 mt-2">Stay organized and productive </p>
      </header>

      {/* To-Do List Component */}
      <TodoList/>
   </section>)
};

export default TodoListPage;
