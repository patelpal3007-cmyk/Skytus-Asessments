import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: '#333', color: 'white' }}>
      <h2><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>🛒 E-Shop</Link></h2>
      <h3><Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart ({totalItems})</Link></h3>
    </nav>
  );
};

export default Navbar;