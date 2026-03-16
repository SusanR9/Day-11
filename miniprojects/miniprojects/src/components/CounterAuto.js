import React, { useState, useEffect } from "react";

function CounterAuto() {

  const [count, setCount] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div>
      <h2>Auto Counter</h2>
      <h3>{count}</h3>
    </div>
  );
}

export default CounterAuto;