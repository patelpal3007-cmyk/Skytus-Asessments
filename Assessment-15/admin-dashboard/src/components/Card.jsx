import React from "react";

const Card = React.memo(({ title, value, color }) => {
  return (
    <div className={`p-6 rounded-2xl shadow text-white ${color}`}>
      <h3 className="text-lg">{title}</h3>
      <p className="text-3xl font-bold mt-3">{value}</p>
    </div>
  );
});

export default Card;