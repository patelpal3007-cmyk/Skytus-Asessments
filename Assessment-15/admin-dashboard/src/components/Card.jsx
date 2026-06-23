import React from 'react';

const Card = ({ title, value, description }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="card-value">{value}</p>
      {description && <p className="card-description">{description}</p>}
    </div>
  );
};

export default Card;
