import {
  Lock,
  Mail,
  Eye,
  Home,
  User,
  LogOut,
  Users,
  ShieldCheck,
  BarChart3,
  Clock,
  UserRound,
} from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <ShieldCheck size={28} />
          <span>Auth System</span>
        </div>

        <div className="navlinks">
          <a><Home size={20} /> Home</a>
          <a><User size={20} /> Profile</a>
          <a><LogOut size={20} /> Logout</a>
        </div>
      </nav>

      <main className="main">
        <section className="login-section">
          <div className="login-card">
            <div className="lock-circle">
              <Lock size={48} />
            </div>

            <h2>Welcome Back</h2>
            <p>Sign in to your account</p>

            <label>Email</label>
            <div className="input-box">
              <Mail size={20} />
              <input type="email" placeholder="user@example.com" />
            </div>

            <label>Password</label>
            <div className="input-box">
              <Lock size={20} />
              <input type="password" placeholder="••••••••••" />
              <Eye size={20} />
            </div>

            <div className="options">
              <div>
                <input type="checkbox" />
                <span>Remember me</span>
              </div>
              <a href="#">Forgot password?</a>
            </div>

            <button>Sign In</button>

            <div className="divider">
              <span></span>
              OR
              <span></span>
            </div>

            <p className="signup">
              Don't have an account? <a href="#">Sign Up</a>
            </p>
          </div>
        </section>

        <section className="dashboard">
          <h1>Hello, User! 👋</h1>
          <p className="welcome">Welcome to your dashboard</p>

          <div className="stats">
            <Stat icon={<Users />} number="12" title="Total Users" blue />
            <Stat icon={<ShieldCheck />} number="8" title="Active Sessions" green />
            <Stat icon={<BarChart3 />} number="24" title="Total Logins" purple />
            <Stat icon={<Clock />} number="2" title="Online Now" orange />
          </div>

          <div className="info-card">
            <h2>Profile Information</h2>

            <Info icon={<UserRound />} label="Name" value="pal patel" />
            <Info icon={<Mail />} label="Email" value="user@example.com" />
            <Info icon={<Users />} label="Role" value={<span className="badge">User</span>} />
            <Info icon={<Clock />} label="Member Since" value="11 June 2026" />
          </div>

          <div className="activity-card">
            <h2>Recent Activity</h2>

            <table>
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Logged in</td>
                  <td>11 June 2026, 10:30 AM</td>
                </tr>
                <tr>
                  <td>Viewed Profile</td>
                  <td>11 June 2026, 10:45 AM</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ icon, number, title, blue, green, purple, orange }) {
  let color = blue ? "blue" : green ? "green" : purple ? "purple" : orange ? "orange" : "";

  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <h2>{number}</h2>
      <p>{title}</p>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-left">
        {icon}
        <span>{label}</span>
      </div>
      <div>{value}</div>
    </div>
  );
}

export default App;