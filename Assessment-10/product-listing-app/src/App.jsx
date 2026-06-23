import { useEffect, useState } from "react";
import { fetchProducts } from "./api/productApi";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <div className="app">
      <header>
        <h1>API Product Listing</h1>
        <p>Products fetched from public API using ReactJS</p>
      </header>

      {loading && <h2 className="loading">Loading products...</h2>}

      {error && <h2 className="error">{error}</h2>}

      {!loading && !error && <ProductList products={products} />}
    </div>
  );
}

export default App;