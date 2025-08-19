import { useState } from "react";
import MyCounter from "./assets/Components/MyCounter";
import IncreaseDecreaseCount from "./assets/Components/IncreaseDecreaseCount";  

import "./App.css";
import UseEffectForTitle from "./assets/Components/UseEffectForTitle";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      {/* <h2>Counter Example</h2> */}
      {/* <MyCounter /> */}
      <IncreaseDecreaseCount />
      {/* <UseEffectForTitle /> */}
    </div>
  );
}

export default App;
