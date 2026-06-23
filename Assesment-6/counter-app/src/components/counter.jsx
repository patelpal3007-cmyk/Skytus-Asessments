import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const LIMIT = 10;

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>Counter App</h1>

      <div className="counter-box">
        {count}
      </div>

      <div className="button-group">
        <button
          className="btn increase"
          onClick={increase}
        >
          +
        </button>

        <button
          className="btn decrease"
          onClick={decrease}
          disabled={count === 0}
        >
          -
        </button>

        <button
          className="btn reset"
          onClick={reset}
        >
          Reset
        </button>
      </div>

      {count > LIMIT && (
        <p className="warning">
          ⚠ Counter exceeded limit of {LIMIT}
        </p>
      )}
    </div>
  );
}

export default Counter;