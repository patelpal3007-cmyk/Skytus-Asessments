import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <nav className="navbar">
        <h2>My Profile</h2>

        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="profile-card">
        <img src={user?.image} alt="profile" />

        <h2>
          {user?.firstName} {user?.lastName}
        </h2>

        <p>Email: {user?.email}</p>
        <p>Username: {user?.username}</p>
        <p>Gender: {user?.gender}</p>
      </div>
    </div>
  );
};

export default Profile;