import React from "react";
import { LayoutDashboard, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = React.memo(() => {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-5">
      <h1 className="text-2xl font-bold mb-10 text-cyan-400">
        AdminPro
      </h1>

      <nav className="space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl ${
              isActive ? "bg-cyan-500" : "hover:bg-slate-800"
            }`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl ${
              isActive ? "bg-cyan-500" : "hover:bg-slate-800"
            }`
          }
        >
          <Users size={20} />
          Users
        </NavLink>
      </nav>
    </aside>
  );
});

export default Sidebar;