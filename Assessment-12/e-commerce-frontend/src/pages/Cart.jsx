import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useCart();

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Your Cart is Empty 😔</h2>
        <Link to="/" style={{ color: 'blue', textDecoration: 'none' }}>Go back to shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Shopping Cart</h2>
      {cart.map((item) => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', padding: '15px 0' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            <div>
              <h4 style={{ margin: '0 0 5px 0' }}>{item.title}</h4>
              <p style={{ margin: 0 }}>Qty: {item.quantity} x ${item.price}</p>
            </div>
          </div>
          <button onClick={() => removeFromCart(item.id)} style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer', borderRadius: '4px' }}>
            Remove
          </button>
        </div>
      ))}
      <h3 style={{ textAlign: 'right', marginTop: '20px' }}>Total: ${calculateTotal()}</h3>
    </div>
  );
};

export default Cart;