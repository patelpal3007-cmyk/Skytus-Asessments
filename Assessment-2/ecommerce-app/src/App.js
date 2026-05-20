import React, { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

function App() {

  const [products] = useState([
    {
      id: 1,
      name: "Nike Shoes",
      price: "$120",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$90",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 3,
      name: "Headphones",
      price: "$60",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 4,
      name: "Laptop",
      price: "$800",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 5,
      name: "Phone",
      price: "$500",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 6,
      name: "Bag",
      price: "$70",
      image: "https://via.placeholder.com/200"
    }
  ]);

  return (
    <div>

      <Header />

      <SearchBar />

      <Banner />

      <ProductList products={products} />

      <Footer />

    </div>
  );
}

export default App;