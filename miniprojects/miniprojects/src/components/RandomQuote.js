import React, { useState, useEffect } from "react";

function RandomQuote() {

  const [quote, setQuote] = useState("");

  useEffect(() => {

    const fetchQuote = () => {

      fetch("https://api.quotable.io/random")
      .then(res => res.json())
      .then(data => setQuote(data.content));

    };

    fetchQuote();

    const interval = setInterval(fetchQuote, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div>

      <h2>Random Quote</h2>

      <p>{quote}</p>

    </div>

  );
}

export default RandomQuote;