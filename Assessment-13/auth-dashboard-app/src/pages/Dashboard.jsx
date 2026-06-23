import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>MyApp</h2>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={handleLogout}>Logout</button>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <h1>Dashboard</h1>
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="profile-img"
            onClick={() => navigate("/profile")}
          />
        </div>

        <div className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <p>1,245</p>
          </div>

          <div className="card">
            <h3>Total Sales</h3>
            <p>₹85,000</p>
          </div>

          <div className="card">
            <h3>Projects</h3>
            <p>18</p>
          </div>
        </div>

        <div className="welcome-box">
          <h2>Hello Admin 👋</h2>
          <p>You have successfully logged in.</p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;