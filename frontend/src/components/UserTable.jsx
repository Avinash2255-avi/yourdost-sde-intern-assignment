import React from "react";

export default function UserTable({ users }) {
  if (!users || users.length === 0) {
    return <div style={{ padding: 18, color: "#6b7280" }}>No users to display.</div>;
  }

  return (
    <div className="table-wrap" role="table" aria-label="User directory table">
      <table>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td><img src={u.avatar} alt={`${u.first_name} avatar`} /></td>
              <td>{u.first_name}</td>
              <td>{u.last_name}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
