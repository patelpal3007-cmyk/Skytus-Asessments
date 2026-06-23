import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import Error from '../components/Error';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://fakestoreapi.com/products';
        const response = await axios.get(`${baseUrl}/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'blue', marginBottom: '20px', display: 'inline-block' }}>&larr; Back to Home</Link>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <img src={product.image} alt={product.title} style={{ width: '300px', objectFit: 'contain' }} />
        <div style={{ maxWidth: '500px' }}>
          <h2>{product.title}</h2>
          <h3 style={{ color: 'green' }}>${product.price}</h3>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>
          <button onClick={() => addToCart(product)} style={{ padding: '15px 30px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#333', color: 'white', border: 'none', marginTop: '20px' }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;