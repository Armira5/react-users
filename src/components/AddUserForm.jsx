import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddUserForm({ addUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser({ id: Date.now(), name, email, company: { name: "" } });
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md border border-gray-200"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center border-spacing-4">
        Add New User
      </h2>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">Name</label>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 w-full rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-3 w-full rounded focus:outline-none focus:ring-2 focus:ring-green-400"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-green-500 text-white px-6 py-3 rounded-lg w-full hover:bg-green-600 transition-colors"
      >
        Add User
      </button>
    </form>
  );
}
