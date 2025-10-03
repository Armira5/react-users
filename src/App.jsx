import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import AddUserForm from "./components/AddUserForm";
import EditUserForm from "./components/EditUserForm";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  // Add new user (local)
  const addUser = (newUser) => {
    setUsers([newUser, ...users]);
  };

  // Update user
  const updateUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        Number(user.id) === Number(updatedUser.id) ? updatedUser : user
      )
    );
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((user) => Number(user.id) !== Number(id)));
  };

  // Filter for search
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto p-4">
      <nav className="mb-6 flex justify-start gap-4">
        <Link
          to="/"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Users
        </Link>
        <Link
          to="/add"
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          Add User
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-4 p-2 border rounded w-full max-w-sm"
              />
              <UserList users={filteredUsers} deleteUser={deleteUser} />
            </>
          }
        />
        <Route path="/user/:id" element={<UserDetails users={users} />} />
        <Route path="/add" element={<AddUserForm addUser={addUser} />} />
        <Route
          path="/edit/:id"
          element={<EditUserForm users={users} updateUser={updateUser} />}
        />
      </Routes>
    </div>
  );
}
