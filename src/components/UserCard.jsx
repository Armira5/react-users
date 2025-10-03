import React from "react";
import { Link } from "react-router-dom";

export default function UserCard({ user, deleteUser }) {
  return (
    <div className="border p-4 rounded mb-2 flex justify-between items-center bg-gray-100">
      <div>
        <Link
          to={`/user/${user.id}`}
          className="font-bold text-blue-600 hover:underline"
        >
          {user.name}
        </Link>
        <p>{user.email}</p>
        <p>{user.company?.name || "-"}</p>
      </div>
      <div className="flex gap-2">
        <Link
          to={`/edit/${user.id}`}
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
        >
          Edit
        </Link>
        <button
          onClick={() => deleteUser(user.id)}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
