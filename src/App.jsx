import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    setSubmittedName(input);
    setInput(""); // clear input after submission
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-4">
      <h1 className="text-3xl font-bold mb-8">Name Form</h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-96">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your name"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
          >
            Submit
          </button>
        </form>

        {/* Display submitted name */}
        {submittedName && (
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold">Hello,</p>
            <h2 className="text-2xl font-bold text-blue-600">
              {submittedName}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
