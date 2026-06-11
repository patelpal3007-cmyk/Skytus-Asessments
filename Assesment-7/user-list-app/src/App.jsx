import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <div className="container">
        <h1>User List</h1>
        <p className="subtitle">Search and view users in a clean card layout</p>

        <input
          type="text"
          placeholder="Search user by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        {loading && <p className="message">Loading users...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="user-grid">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <div className="user-card" key={user.id}>
                  <div className="avatar">
                    {user.name.charAt(0)}
                  </div>

                  <h2>{user.name}</h2>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                  <p><strong>City:</strong> {user.address.city}</p>
                  <p><strong>Company:</strong> {user.company.name}</p>
                </div>
              ))
            ) : (
              <p className="message">No users found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;