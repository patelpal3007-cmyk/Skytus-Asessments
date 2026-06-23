import { useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "pal patel",
      email: "pall@gmail.com",
      role: "Frontend Developer",
      active: true,
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@gmail.com",
      role: "UI Designer",
      active: false,
    },
    {
      id: 3,
      name: "priyashi patel",
      email: "priyanshi@gmail.com",
      role: "Backend Developer",
      active: true,
    },
  ]);

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, active: !user.active } : user
    );

    setUsers(updatedUsers);
  };

  const clearUsers = () => {
    setUsers([]);
  };

  return (
    <div className="app">
      <div className="user-box">
        <h1>User List App</h1>
        <p className="subtitle">Manage active and inactive users</p>

        <button className="clear-btn" onClick={clearUsers}>
          Clear All Users
        </button>

        <div className="user-list">
          {users.length === 0 ? (
            <h2 className="no-users">No users available</h2>
          ) : (
            users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                toggleStatus={toggleStatus}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;