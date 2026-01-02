import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="counter-box">
      <h2>{count}</h2>

      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />

      <div className="buttons">
        <button onClick={() => setCount(count + step)}>+</button>
        <button onClick={() => setCount(count - step)} disabled={count <= 0}>
          -
        </button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;
