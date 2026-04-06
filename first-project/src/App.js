import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 My First React App</h1>

      <p>You clicked {count} times</p>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>

      <br /><br />

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default App;