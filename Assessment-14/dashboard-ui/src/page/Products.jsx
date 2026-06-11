import { useDashboard } from "../context/DashboardContext";

const Products = () => {
  const { dashboardData } = useDashboard();

  return (
    <section>
      <h2 className="page-title">Products</h2>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Price</th>
              <th>Category</th>
            </tr>
          </thead>

          <tbody>
            {dashboardData.products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title.slice(0, 35)}...</td>
                <td>₹{Math.round(product.price * 80)}</td>
                <td>{product.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Products;