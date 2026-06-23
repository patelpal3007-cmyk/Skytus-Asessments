import React, { useContext } from 'react';
import ProductForm from '../components/ProductForm';
import { DashboardContext } from '../context/DashboardContext';

const Products = () => {
  const { products, addProduct, deleteProduct } = useContext(DashboardContext);

  const handleAddProduct = (productData) => {
    addProduct(productData);
  };

  return (
    <div className="products">
      <h2>Products</h2>
      <ProductForm onSubmit={handleAddProduct} />
      <div className="products-list">
        {products.length === 0 ? (
          <p>No products yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{product.description}</td>
                  <td>
                    <button onClick={() => deleteProduct(product.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Products;
