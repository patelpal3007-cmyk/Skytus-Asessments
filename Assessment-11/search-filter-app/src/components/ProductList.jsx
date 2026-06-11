import ProductCard from "./ProductCard";

function ProductList({ products }) {
  if (products.length === 0) {
    return <h2 className="no-result">No products found</h2>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;