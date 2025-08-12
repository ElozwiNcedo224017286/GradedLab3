import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    async function getData() {
      try {
        setIsLoading(true);
        let response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Problem loading data");
        }
        let jsonData = await response.json();
        setItems(jsonData);
      } catch (err) {
        console.log("Could not fetch products:", err);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    }
    getData();
  }, []);

  let visibleItems = items.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>🛒 My Product List</h1>

      <input
        type="text"
        placeholder="Type to search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {isLoading && <p>Loading...</p>}
      {hasError && <p style={{ color: "red" }}>Could not load products.</p>}
      {!isLoading && !hasError && visibleItems.length === 0 && (
        <p>No matching items.</p>
      )}

      <div className="product-list">
        {visibleItems.map((prod) => (
          <div key={prod.id} className="product-card">
            <img src={prod.image} alt={prod.title} />
            <h3>{prod.title}</h3>
            <p>${prod.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
