import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUserForm({ users, updateUser }) {
  const { id } = useParams();
  const user = users.find((u) => u.id.toString() === id);
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  if (!user) return <p>User not found</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({ ...user, name, email });
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-4 border rounded shadow"
    >
      <h2 className="font-bold text-xl mb-4">Edit User</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-2 p-2 border rounded w-full"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-2 p-2 border rounded w-full"
      />
      <button
        type="submit"
        className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
      >
        Update User
      </button>
    </form>
  );
}
