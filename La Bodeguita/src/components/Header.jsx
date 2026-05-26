import React from 'react';
import Navbar from './Navbar';

const Header = () => {
  return (
    <header style={{ backgroundColor: '#e2ecc8', padding: '10px 40px', borderBottom: '3px solid #4a3319' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#4a3319', margin: 0, fontFamily: 'Georgia, serif' }}>La Bodeguita 🍷</h1>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;