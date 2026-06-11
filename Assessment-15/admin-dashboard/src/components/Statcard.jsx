import React from "react";

const StatCard = React.memo(({ title, value, icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-500">{title}</p>
          <h3 className="text-3xl font-bold mt-2">{value}</h3>
        </div>

        <div className={`p-4 rounded-xl text-white ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
});

export default StatCard;