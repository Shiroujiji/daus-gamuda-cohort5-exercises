// src/Counter.jsx
import { useState } from "react";

export default function Counter() {
  // 1. 'export default' makes this component shareable
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1); // 2. Function to increment the count
  const decrement = () => setCount(count - 1); // 3. Function to decrement the count
  const reset = () => setCount(0); // 4. Function to reset the count to zero

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
