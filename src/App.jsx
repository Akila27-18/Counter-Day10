import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <h1 className="text-3xl font-bold mb-8">Name Display</h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-96">
        <label className="block text-lg font-medium mb-2">
          Enter your name:
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name..."
          className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="mt-6 text-center">
          <p className="text-lg font-semibold">Hello,</p>
          <h2 className="text-2xl font-bold text-blue-600">
            {name || "Stranger 👋"}
          </h2>
        </div>
      </div>
    </div>
  );
}
