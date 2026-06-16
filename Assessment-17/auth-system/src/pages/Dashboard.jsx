import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <nav className="navbar">
        <h2>Auth Dashboard</h2>

        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="content">
        <h1>Welcome, {user?.firstName || "User"} 👋</h1>
        <p>This page is protected. Only logged-in users can access it.</p>

        <div className="cards">
          <div className="card">
            <h3>Protected Route</h3>
            <p>/dashboard is only visible after login.</p>
          </div>

          <div className="card">
            <h3>JWT Stored</h3>
            <p>Token is stored in localStorage.</p>
          </div>

          <div className="card">
            <h3>Token Expiry</h3>
            <p>Basic expiry check is handled using jwt-decode.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;