import { useState, useEffect } from "react";

const UseEffectForTitle = () => {
  // initialize state
  const [count, setCount] = useState(0);

  //useEffect for side effects
  useEffect(() => {
    //update document title whenever count changes
    document.title = `Count: ${count}`;
  }, [count]);

  //useEffect for mount alert
  useEffect(() => {
    alert("Component is mounted");
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)} className="button">
        Click here
      </button>

      <h2> Count displayer: {count}</h2>
    </div>
  );
};

export default UseEffectForTitle;
