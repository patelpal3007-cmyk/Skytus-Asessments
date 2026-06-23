import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>

        <div className="bottom">
          <span className="price">${product.price}</span>
          <span className="rating">⭐ {product.rating.rate}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;