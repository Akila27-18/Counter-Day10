import React from "react";

export default function App() {
  const fruits = [
    { id: 1, name: "Apple", icon: "🍎" },
    { id: 2, name: "Banana", icon: "🍌" },
    { id: 3, name: "Orange", icon: "🍊" },
    { id: 4, name: "Mango", icon: "🥭" },
    { id: 5, name: "Grapes", icon: "🍇" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-6">
      <h1 className="text-3xl font-bold mb-8">Fruit List 🍉</h1>

      <div className="bg-white p-8 rounded-2xl shadow-surface w-80">
        <ul className="space-y-3">
          {fruits.map((fruit) => (
            <React.Fragment key={fruit.id}>
              <li className="flex items-center gap-3 text-lg font-medium">
                <span className="text-2xl">{fruit.icon}</span>
                {fruit.name}
              </li>
            </React.Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
}
