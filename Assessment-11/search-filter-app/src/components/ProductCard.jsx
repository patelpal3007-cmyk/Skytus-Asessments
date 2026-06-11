function ProductCard({ product }) {
  return (
    <div className="product-card">
      <span className="badge">{product.badge}</span>

      <img src={product.image} alt={product.name} />

      <p className="category">{product.category}</p>
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>

      <button className="cart-btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard;