import { useState, useEffect } from "react";

export default function CounterWithTitle() {
  const [count, setCount] = useState(0);

  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Counter with Title Update</h1>
      <p className="text-xl mb-6">Current count: {count}</p>
      <div className="flex gap-4">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded-2xl shadow-md hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded-2xl shadow-md hover:bg-green-600"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
