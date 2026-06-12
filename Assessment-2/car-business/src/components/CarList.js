 import React from "react";
import CarCard from "./CarCard";

function CarList({ cars }) {
  return (
    <div className="cars-section">
      <h2>Available Cars</h2>

      {cars.length === 0 ? (
        <p className="no-result">No cars found</p>
      ) : (
        <div className="car-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CarList;