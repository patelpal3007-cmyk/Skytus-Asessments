import { useEffect, useRef, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import ProductList from "./components/ProductList";
import productsData from "./data/products.js";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesPrice =
      priceRange === "All" ||
      (priceRange === "0-50" && product.price <= 50) ||
      (priceRange === "51-100" &&
        product.price > 50 &&
        product.price <= 100) ||
      (priceRange === "101-300" &&
        product.price > 100 &&
        product.price <= 300);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setPriceRange("All");
    searchRef.current?.focus();
  };

  return (
    <div className="app">
      <header className="header">
        <h1>
          Discover <span>Amazing Products</span>
        </h1>
        <p>Real-time search and filter using ReactJS</p>
      </header>

      <main className="layout">
        <Sidebar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          searchRef={searchRef}
          clearFilters={clearFilters}
        />

        <section className="content">
          <div className="result-bar">
            Showing {filteredProducts.length} of {productsData.length} products
          </div>

          <ProductList products={filteredProducts} />
        </section>
      </main>
    </div>
  );
}

export default App;