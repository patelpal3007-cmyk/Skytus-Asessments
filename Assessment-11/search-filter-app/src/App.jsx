import { useEffect, useState } from "react";
import "./App.css";

import productsData from "./data/products";
import SearchFilter from "./components/SearchFilter";
import ProductList from "./components/ProductList";

function App() {
  const [products] = useState(productsData);
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");

  useEffect(() => {
    let result = products;

    if (search !== "") {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter((product) => product.category === category);
    }

    if (price === "low") {
      result = result.filter((product) => product.price < 5000);
    } else if (price === "medium") {
      result = result.filter(
        (product) => product.price >= 5000 && product.price <= 60000
      );
    } else if (price === "high") {
      result = result.filter((product) => product.price > 60000);
    }

    setFilteredProducts(result);
  }, [search, category, price, products]);

  return (
    <div className="app">
      <h1>Search & Filter Products</h1>
      <p className="subtitle">Real-time product search using ReactJS</p>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        price={price}
        setPrice={setPrice}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;