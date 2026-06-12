import React from "react";

function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} />

      <div className="car-info">
        <span>{car.type}</span>
        <h3>{car.name}</h3>
        <p>{car.price}</p>
        <button>View Details</button>
      </div>
    </div>
  );
}

export default CarCard;