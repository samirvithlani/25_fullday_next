"use client";
import { UserType } from "@/lib/types";
import axios from "axios";
import { useEffect, useState } from "react";

export default function UserListComponent() {
  const [users, setusers] = useState<UserType[]>([]);

  async function LoadUser() {
    const { data } = await axios.get("https://node5.onrender.com/user/user/");
    setusers(data.data);
  }

  async function deleteUser(id: string) {
    const { status } = await axios.delete(
      `https://node5.onrender.com/user/user/${id}`
    );
    console.log("Delete status", status);
  }

  useEffect(() => {
    LoadUser();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">User List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  ID
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  Name
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  Email
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  Age
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
                <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4 font-mono text-xs text-gray-500">
                    {u._id}
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {u.name}
                  </td>
                  <td className="py-3 px-4">{u.email}</td>
                  <td className="py-3 px-4">{u.age}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                        u.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {u.isActive ? "Active" : "Not active"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => deleteUser(u._id)}
                      className="bg-red-500 text-white text-xs font-medium px-3 py-1.5 rounded hover:bg-red-600 transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}