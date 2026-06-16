import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Briefcase,
  CheckSquare,
  BarChart3,
  Settings,
  HelpCircle,
  Bell,
  CalendarDays,
  Menu,
  ChevronDown,
  Check,
  UserRound,
  DollarSign,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./App.css";

const chartData = [
  { day: "May 12", completed: 42, progress: 25, pending: 10 },
  { day: "May 13", completed: 60, progress: 30, pending: 15 },
  { day: "May 14", completed: 55, progress: 34, pending: 18 },
  { day: "May 15", completed: 78, progress: 38, pending: 20 },
  { day: "May 16", completed: 70, progress: 42, pending: 22 },
  { day: "May 17", completed: 88, progress: 46, pending: 26 },
  { day: "May 18", completed: 100, progress: 53, pending: 30 },
];

const pieData = [
  { name: "Completed", value: 1320, color: "#1677ff" },
  { name: "In Progress", value: 620, color: "#ff8a18" },
  { name: "Pending", value: 400, color: "#b8c2cc" },
];

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Users", icon: Users },
  { name: "Roles & Permissions", icon: ShieldCheck },
  { name: "Projects", icon: Briefcase },
  { name: "Tasks", icon: CheckSquare },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

function App() {
  const [role, setRole] = useState("Admin");

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logoIcon">
            <Users size={22} />
          </div>
          <h2>WorkNest</h2>
        </div>

        <label className="label">Current Role</label>
        <div className="selectBox">
          <ShieldCheck size={18} />
          <span>{role}</span>
          <ChevronDown size={16} />
        </div>

        <nav>
          {menu.map((item, index) => {
            const Icon = item.icon;
            return (
              <div className={`navItem ${index === 0 ? "active" : ""}`} key={item.name}>
                <Icon size={19} />
                <span>{item.name}</span>
              </div>
            );
          })}
        </nav>

        <div className="roleBox">
          <p>SWITCH ROLE</p>
          {["Admin", "Manager", "Employee"].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={role === r ? "selected" : ""}
            >
              <ShieldCheck size={17} />
              {r}
              {role === r && <Check size={17} />}
            </button>
          ))}
        </div>

        <div className="helpBox">
          <HelpCircle size={24} />
          <div>
            <b>Need Help?</b>
            <span>Contact support</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <Menu />
          <div className="profile">
            <div className="bell">
              <Bell size={20} />
              <span>3</span>
            </div>
            <img src="https://i.pravatar.cc/80?img=12" alt="admin" />
            <b>John Admin</b>
            <ChevronDown size={16} />
          </div>
        </header>

        <section className="content">
          <div className="titleRow">
            <div>
              <h1>Dashboard</h1>
              <p>Welcome back, John! Here's what's happening today.</p>
            </div>
            <button className="dateBtn">
              <CalendarDays size={18} />
              May 12, 2024 - May 18, 2024
              <ChevronDown size={16} />
            </button>
          </div>

          <div className="cards">
            <Stat title="Total Users" value="1,248" icon={<UserRound />} color="blue" />
            <Stat title="Total Projects" value="86" icon={<Briefcase />} color="green" />
            <Stat title="Tasks Completed" value="2,340" icon={<CheckSquare />} color="purple" />
            <Stat title="Revenue" value="$54,280" icon={<DollarSign />} color="orange" />
          </div>

          <div className="gridTwo">
            <div className="panel large">
              <div className="panelHead">
                <h3>Project Overview</h3>
                <button>This Week <ChevronDown size={15} /></button>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="completed" stroke="#1677ff" strokeWidth={3} />
                  <Line type="monotone" dataKey="progress" stroke="#ff8a18" strokeWidth={3} />
                  <Line type="monotone" dataKey="pending" stroke="#b8c2cc" strokeDasharray="6 6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="panel">
              <h3>Task Status</h3>
              <div className="pieWrap">
                <PieChart width={210} height={210}>
                  <Pie data={pieData} dataKey="value" innerRadius={65} outerRadius={90}>
                    {pieData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                </PieChart>

                <div className="legend">
                  {pieData.map((item) => (
                    <p key={item.name}>
                      <span style={{ background: item.color }}></span>
                      {item.name}
                      <b>{item.value}</b>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bottomGrid">
            <ListPanel title="Recent Users" type="users" />
            <ListPanel title="Recent Tasks" type="tasks" />
            <ListPanel title="Announcements" type="news" />
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ title, value, icon, color }) {
  return (
    <div className="stat">
      <div className={`statIcon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <span>↑ 12.5% from last week</span>
      </div>
    </div>
  );
}

function ListPanel({ title, type }) {
  const data =
    type === "users"
      ? ["Emma Johnson", "Michael Smith", "Sophia Williams", "James Brown"]
      : type === "tasks"
      ? ["Design new landing page", "API Integration", "Database Optimization", "User Authentication"]
      : ["System Maintenance", "New Feature Released", "Team Meeting"];

  return (
    <div className="panel">
      <div className="panelHead">
        <h3>{title}</h3>
        <a>View All</a>
      </div>

      {data.map((item, i) => (
        <div className="listItem" key={item}>
          <img src={`https://i.pravatar.cc/60?img=${i + 20}`} alt="" />
          <div>
            <b>{item}</b>
            <p>{type === "users" ? "example@gmail.com" : "Web Design Project"}</p>
          </div>
          <span>{i % 2 === 0 ? "Completed" : "Pending"}</span>
        </div>
      ))}
    </div>
  );
}

export default App;