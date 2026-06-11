import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, Users } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="logo">Palli</h2>

      <nav>
        <NavLink to="/dashboard/overview">
          <LayoutDashboard size={20} />
          Overview
        </NavLink>

        <NavLink to="/dashboard/products">
          <Package size={20} />
          Products
        </NavLink>

        <NavLink to="/dashboard/users">
          <Users size={20} />
          Users
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;