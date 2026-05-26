import React, { useEffect, useState } from 'react';

const Footer = () => {
  const [personal, setPersonal] = useState([]);

  useEffect(() => {
    fetch('/data/personal.json')
      .then((res) => res.json())
      .then((data) => setPersonal(data))
      .catch((err) => console.error("Error cargando personal:", err));
  }, []);

  return (
    <footer style={{ backgroundColor: '#4a3319', color: '#e2ecc8', padding: '40px', marginTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ flex: '1', minWidth: '250px' }}>
          <h3>La Bodeguita S.A.</h3>
          <p>📍 Av. de las Bodegas 1234, Mendoza, Argentina</p>
          <p>📞 +54 11 4321-0987</p>
          <p>📩 contacto@labodeguita.com</p>
          <p><em>"Los mejores elixires seleccionados para tu paladar."</em></p>
        </div>
        
        <div style={{ flex: '2', minWidth: '300px' }}>
          <h3 style={{ textAlign: 'center' }}>Nuestro Staff Especializado</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {personal.map((p) => (
              <div key={p.id} style={{ backgroundColor: '#8d775f', color: '#faf9f5', padding: '10px', borderRadius: '8px', textAlign: 'center', width: '130px' }}>
                <img src={p.foto} alt={p.nombre} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
                <h4 style={{ margin: '8px 0 4px 0', fontSize: '0.9rem' }}>{p.nombre}</h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: '#e2ecc8' }}>{p.puesto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '20px', borderTop: '1px solid #8d775f', paddingTop: '10px', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} La Bodeguita. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;