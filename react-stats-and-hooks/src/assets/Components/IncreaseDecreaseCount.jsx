import { useState } from "react";

const IncreaseDecreaseCount = () => {
  // Step 1: Initialize state with useState hook

  const [count, setCount] = useState(0);

  // Step 2: creat a functions to update state

  const increase = (prev) => {
    setCount((prev) => prev + 1);
  };
  const decrease = () => {
    setCount((prev) => prev - 1);
  };
  const reset = () => setCount(0);

  // step-3 render

  return (
    <div>
      <h2 className="bg">Initial click count: {count}</h2>
      <button onClick={reset} className="button">
        Reset count
      </button>
      <button onClick={increase} className="button">
        Increase count
      </button>
      <button onClick={decrease} className="button">
        Decrease count
      </button>
    </div>
  );
};

export default IncreaseDecreaseCount;
