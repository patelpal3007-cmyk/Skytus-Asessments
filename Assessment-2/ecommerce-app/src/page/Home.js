import React from "react";
import Banner from "../components/Banner";

function Home() {
  return (
    <div>

      <Banner />

      <div className="home-content">

        <h1>Welcome to ShopEase</h1>

        <p>
          Buy latest products with amazing discounts.
        </p>

      </div>

    </div>
  );
}

export default Home;