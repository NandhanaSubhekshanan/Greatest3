import React, { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    const n3 = parseFloat(num3);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      setResult("Please enter valid numbers.");
      return;
    }

    const greatest = Math.max(n1, n2, n3);
    setResult(`Greatest Number = ${greatest}`);
  };

  return (
    <div className="app">
      <div className="card">
        <h2>Greatest of 3 Numbers</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="number"
            placeholder="Enter first number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
          <input
            type="number"
            placeholder="Enter second number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <input
            type="number"
            placeholder="Enter third number"
            value={num3}
            onChange={(e) => setNum3(e.target.value)}
          />
          <button type="submit">Find</button>
        </form>

        <div className="result">
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
