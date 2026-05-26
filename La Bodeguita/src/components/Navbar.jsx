import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

const Navbar = () => {
  const linkStyle = {
    color: '#4a3319',
    textDecoration: 'none',
    fontWeight: 'bold',
    margin: '0 15px'
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
      <div>
        <Link to="/" style={linkStyle}>Inicio</Link>
        <Link to="/productos" style={linkStyle}>Productos</Link>
        <Link to="/agregar" style={linkStyle}>Agregar Producto</Link>
      </div>
      <CartWidget />
    </nav>
  );
};

export default Navbar;