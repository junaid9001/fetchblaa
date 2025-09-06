import { useEffect, useState } from "react";

function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => setQuotes(data.quotes.slice(0, 10)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div >
      <ol>
      {quotes.map((quote) => (
        <li key={quote.id}>{quote.quote}</li>
      ))}
      </ol>
    </div>
  );
}

export default App;
