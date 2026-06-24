import { useDashboard } from "../context/DashboardContext";

function Products() {
  const { products, loading, error } = useDashboard();

  if (loading) return <h2 className="message">Loading products...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <section>
      <h2 className="page-title">Products</h2>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Rating</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.title}</td>
                <td>{product.brand}</td>
                <td>${product.price}</td>
                <td>{product.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Products;