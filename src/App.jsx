import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return; // prevent empty tasks
    setTasks([...tasks, task]);
    setTask(""); // clear input
  };

  // Delete task by index
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <h1 className="text-3xl font-bold mb-8">To-Do List App</h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-96">
        {/* Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((t, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-xl"
            >
              <span>{t}</span>
              <button
                onClick={() => deleteTask(index)}
                className="px-3 py-1 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty state */}
        {tasks.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No tasks yet 😴</p>
        )}
      </div>
    </div>
  );
}
