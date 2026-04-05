import React, { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h1>Counter App</h1>

        <h2 className="count">{count}</h2>

        {count === 0 && (
          <p className="warning">Minimum limit reached</p>
        )}

        <div className="buttons">
          <button className="btn inc" onClick={increment}>➕ Increment</button>
          <button className="btn dec" onClick={decrement}>➖ Decrement</button>
          <button className="btn reset" onClick={reset}>🔄 Reset</button>
        </div>
      </div>
    </div>
  );
}

export default Counter;