import React, { useState } from "react";

function Counter() {
  // State Management
  const [count, setCount] = useState(0);

  // Counter Limit
  const limit = 10;

  // Increase Function
  const increaseCount = () => {
    setCount(count + 1);
  };

  // Decrease Function
  const decreaseCount = () => {
    setCount(count - 1);
  };

  // Reset Function
  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1 className="title">React Counter App</h1>

      <h2 className="count">{count}</h2>

      {/* Conditional Rendering */}
      {count > limit && (
        <p className="warning">
          Warning: Counter value exceeded {limit}!
        </p>
      )}

      <div className="button-group">
        {/* Event Handling */}
        <button onClick={increaseCount} className="btn increase">
          Increase
        </button>

        {/* Disable Button */}
        <button
          onClick={decreaseCount}
          className="btn decrease"
          disabled={count === 0}
        >
          Decrease
        </button>

        <button onClick={resetCount} className="btn reset">
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;