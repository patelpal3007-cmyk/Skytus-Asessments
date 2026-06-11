import React from "react";
import { Users, ShoppingBag, DollarSign, Activity } from "lucide-react";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value="1,240"
          icon={<Users />}
          color="bg-blue-500"
        />

        <StatCard
          title="Orders"
          value="320"
          icon={<ShoppingBag />}
          color="bg-purple-500"
        />

        <StatCard
          title="Revenue"
          value="₹84,000"
          icon={<DollarSign />}
          color="bg-green-500"
        />

        <StatCard
          title="Active"
          value="89%"
          icon={<Activity />}
          color="bg-orange-500"
        />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-xl font-bold mb-4">Monthly Performance</h3>

        <div className="space-y-4">
          <div>
            <p>Sales</p>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-cyan-500 h-3 rounded-full w-[80%]"></div>
            </div>
          </div>

          <div>
            <p>Users</p>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-purple-500 h-3 rounded-full w-[65%]"></div>
            </div>
          </div>

          <div>
            <p>Revenue</p>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full w-[90%]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;