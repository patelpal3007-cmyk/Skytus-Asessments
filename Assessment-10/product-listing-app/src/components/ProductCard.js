import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="category">{product.category}</p>

      <p className="price">₹ {Math.round(product.price * 83)}</p>

      <p className="description">
        {product.description.substring(0, 90)}...
      </p>

      <button>View Product</button>
    </div>
  );
}

export default ProductCard;