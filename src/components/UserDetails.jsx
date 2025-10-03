import React from "react";
import { useParams, Link } from "react-router-dom";

export default function UserDetails({ users }) {
  const { id } = useParams();
  const user = users.find((u) => u.id === Number(id));

  if (!user) return <p>User not found</p>;

  return (
    <div className="max-w-sm mx-auto p-4 border rounded">
      <h2 className="font-bold text-xl mb-2">{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone || "-"}</p>
      <p>Website: {user.website || "-"}</p>
      <p>Company: {user.company?.name || "-"}</p>
      <p>
        Address: {user.address?.street || "-"}, {user.address?.city || "-"}
      </p>
      <Link to="/" className="text-blue-500 mt-2 inline-block">
        Back
      </Link>
    </div>
  );
}
