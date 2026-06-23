import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', width: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
        <h4 style={{ fontSize: '14px', height: '40px', overflow: 'hidden', marginTop: '10px' }}>{product.title}</h4>
        <p><strong>${product.price}</strong></p>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
        <Link to={`/product/${product.id}`} style={{ color: 'blue', textDecoration: 'none', textAlign: 'center', border: '1px solid blue', padding: '5px' }}>
          View Details
        </Link>
        <button onClick={() => addToCart(product)} style={{ padding: '8px', cursor: 'pointer', backgroundColor: '#333', color: 'white', border: 'none' }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;