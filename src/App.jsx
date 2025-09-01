import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <h1 className="text-3xl font-bold mb-8">Click Counter</h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-80 text-center">
        <h2 className="text-5xl font-mono mb-6">{count}</h2>

        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-3 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
        >
          Click Me
        </button>
      </div>
    </div>
  );
}
