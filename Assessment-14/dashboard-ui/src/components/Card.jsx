function Card({ title, value, icon }) {
  return (
    <div className="card">
      <span>{icon}</span>
      <div>
        <h3>{title}</h3>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default Card;