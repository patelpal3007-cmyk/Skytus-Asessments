import React, { useState } from "react";
import "./App.css";

function UserCard({ user, toggleStatus, deleteUser }) {
  return (
    <div className={`user-card ${user.active ? "active-card" : "inactive-card"}`}>
      <div className="avatar">{user.name.charAt(0)}</div>

      <div className="user-info">
        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <span className={user.active ? "status active" : "status inactive"}>
          {user.active ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="buttons">
        <button onClick={() => toggleStatus(user.id)} className="toggle-btn">
          {user.active ? "Deactivate" : "Activate"}
        </button>

        <button onClick={() => deleteUser(user.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Pal Patel",
      email: "patelpal3007@gmail.com",
      active: true,
    },
    {
      id: 2,
      name: "Aryan Parmaar",
      email: "aryandarbar8@gmail.com",
      active: false,
    },
    {
      id: 3,
      name: "Dhruv Tandel",
      email: "dhruv@gmail.com",
      active: true,
    },
    {
      id: 4,
      name: "Neha Verma",
      email: "neha@gmail.com",
      active: false,
    },
  ]);

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, active: !user.active } : user
    );

    setUsers(updatedUsers);
  };

  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  const clearUsers = () => {
    setUsers([]);
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>User Management App</h1>
          <p>React components, props, state, events and conditional rendering</p>
        </header>

        <div className="top-bar">
          <h3>Total Users: {users.length}</h3>

          {users.length > 0 && (
            <button onClick={clearUsers} className="clear-btn">
              Clear All Users
            </button>
          )}
        </div>

        <div className="user-list">
          {users.length === 0 ? (
            <div className="empty-box">
              <h2>No users available</h2>
              <p>Please add users to display the list.</p>
            </div>
          ) : (
            users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                toggleStatus={toggleStatus}
                deleteUser={deleteUser}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;