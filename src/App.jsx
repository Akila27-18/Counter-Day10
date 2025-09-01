import React from "react";

export default function App() {
  const users = [
    { id: 1, name: "Alice", age: 25, icon: "👩" },
    { id: 2, name: "Bob", age: 30, icon: "👨" },
    { id: 3, name: "Charlie", age: 28, icon: "🧑" },
    { id: 4, name: "Diana", age: 22, icon: "👩‍🦰" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 p-6">
      <h1 className="text-3xl font-bold mb-8">User Table 👥</h1>

      <div className="overflow-x-auto bg-white p-6 rounded-2xl shadow-surface w-full max-w-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2 border-b">Icon</th>
              <th className="px-4 py-2 border-b">Name</th>
              <th className="px-4 py-2 border-b">Age</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <React.Fragment key={user.id}>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b text-xl">{user.icon}</td>
                  <td className="px-4 py-2 border-b">{user.name}</td>
                  <td className="px-4 py-2 border-b">{user.age}</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
