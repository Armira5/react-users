import React from "react";
import UserCard from "./UserCard";

export default function UserList({ users, deleteUser }) {
  if (users.length === 0) return <p>No users found.</p>;
  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} deleteUser={deleteUser} />
      ))}
    </div>
  );
}
