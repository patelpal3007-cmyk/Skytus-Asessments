import { useDashboard } from "../context/DashboardContext";

function Users() {
  const { users, loading, error } = useDashboard();

  if (loading) return <h2 className="message">Loading users...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <section>
      <h2 className="page-title">Users</h2>

      <div className="user-grid">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <img src={user.image} alt={user.firstName} />
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>{user.email}</p>
            <span>{user.role || "User"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Users;