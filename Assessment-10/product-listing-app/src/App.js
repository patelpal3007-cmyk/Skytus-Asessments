import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import { getProducts } from "./Services/productApi";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);
      setError("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>🛍️ Product Listing App</h1>
        <p>Products fetched from public API using ReactJS</p>
      </header>

      {loading && <h2 className="loading">Loading products...</h2>}

      {error && <h2 className="error">{error}</h2>}

      {!loading && !error && <ProductList products={products} />}
    </div>
  );
}

export default App;