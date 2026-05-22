import React, { useState } from "react";

import productsData from "../data/products";

import ProductCard from "../components/ProductCard";

import SearchBar from "../components/SearchBar";

function Products() {

  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="page-title">Products</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="product-grid">

        {filteredProducts.map((product) => (

          <ProductCard key={product.id} product={product} />

        ))}

      </div>

    </div>
  );
}

export default Products;