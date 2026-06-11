import React from "react";
import { Bell, Search } from "lucide-react";

const Header = React.memo(() => {
  return (
    <header className="h-20 bg-white shadow flex items-center justify-between px-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Admin Dashboard
        </h2>
        <p className="text-sm text-slate-500">
          Welcome back, Patel
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2"
          />
        </div>

        <Bell className="text-slate-600" />

        <div className="w-11 h-11 rounded-full bg-cyan-500 text-white flex items-center justify-center font-bold">
          P
        </div>
      </div>
    </header>
  );
});

export default Header;