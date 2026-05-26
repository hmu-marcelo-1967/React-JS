import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ backgroundColor: '#e2ecc8', padding: '40px', borderRadius: '15px', border: '2px solid #4a3319' }}>
        <h2 style={{ color: '#4a3319', fontSize: '2.5rem', marginBottom: '20px' }}>¡Bienvenidos a La Bodeguita!</h2>
        <p style={{ fontSize: '1.2rem', color: '#4a3319', maxWidth: '600px', margin: '0 auto 30px auto', lineHeight: '1.6' }}>
          Descubre nuestra exclusiva selección de vinos de autor, cervezas artesanales premium y destilados de colección. Pasión por la calidad, directo a tu mesa.
        </p>
        <Link to="/productos" style={{
          backgroundColor: '#4a3319',
          color: '#e2ecc8',
          padding: '12px 25px',
          textDecoration: 'none',
          borderRadius: '5px',
          fontWeight: 'bold',
          fontSize: '1.1rem'
        }}>
          Explorar Catálogo
        </Link>
      </div>
    </div>
  );
};

export default Home;