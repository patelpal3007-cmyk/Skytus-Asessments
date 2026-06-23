function UserCard({ user, toggleStatus }) {
  return (
    <div className={user.active ? "user-card active" : "user-card inactive"}>
      <h2>{user.name}</h2>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Role:</strong> {user.role}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={user.active ? "status-active" : "status-inactive"}>
          {user.active ? "Active" : "Inactive"}
        </span>
      </p>

      <button onClick={() => toggleStatus(user.id)}>
        {user.active ? "Make Inactive" : "Make Active"}
      </button>
    </div>
  );
}

export default UserCard;