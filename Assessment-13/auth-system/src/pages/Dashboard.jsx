import "./Dashboard.jsx";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "palli",
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <div className="avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h1>Welcome back, {user.name}!</h1>

        <p>
          This is your secure dashboard. You are successfully authenticated.
        </p>

        <div className="dashboard-actions">
          <button onClick={() => (window.location.href = "/profile")}>
            Go to Profile
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;