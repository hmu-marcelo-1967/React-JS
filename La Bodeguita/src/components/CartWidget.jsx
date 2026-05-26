import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartWidget = () => {
  const { totalQuantity } = useCart();

  return (
    <Link to="/carrito" style={{ position: 'relative', textDecoration: 'none', fontSize: '1.5rem' }}>
      🛒
      {totalQuantity > 0 && (
        <span style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          backgroundColor: '#4a3319',
          color: '#e2ecc8',
          borderRadius: '50%',
          padding: '2px 6px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>
          {totalQuantity}
        </span>
      )}
    </Link>
  );
};

export default CartWidget;