import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          className="big-profile"
        />

        <h1>Admin User</h1>
        <p>{email}</p>

        <div className="profile-info">
          <p><strong>Role:</strong> Admin</p>
          <p><strong>Location:</strong> India</p>
          <p><strong>Status:</strong> Active</p>
        </div>

        <div className="profile-buttons">
          <Link to="/dashboard">Back to Dashboard</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;