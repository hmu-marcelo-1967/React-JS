import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const DetalleProducto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    fetch('/data/productos.json')
      .then((res) => res.json())
      .then((data) => {
        const encontrado = data.find((p) => p.id === parseInt(id));
        setProducto(encontrado);
      })
      .catch((err) => console.error("Error en detalle:", err));
  }, [id]);

  if (!producto) return <p style={{ textAlign: 'center', marginTop: '40px', color: '#8d775f', fontStyle: 'italic' }}>Cargando detalles del producto...</p>;

  return (
    <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginTop: '20px' }}>
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        style={{ width: '100%', maxWidth: '400px', height: 'auto', borderRadius: '8px', objectFit: 'cover', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }} 
      />
      <div style={{ flex: '1', minWidth: '300px' }}>
        <h2 style={{ color: '#4a3319', fontSize: '2rem', margin: '0 0 10px 0' }}>{producto.nombre}</h2>
        <span style={{ backgroundColor: '#e2ecc8', color: '#4d6040', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}>
          {producto.categoria}
        </span>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: '20px 0', color: '#333' }}>{producto.descripcion}</p>
        <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#4d6040', margin: '10px 0' }}>${producto.precio}</p>

        {/* Control de Cantidad y Botón */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
          <div style={{ border: '1px solid #4a3319', borderRadius: '4px', display: 'flex', overflow: 'hidden' }}>
            <button 
              onClick={() => setCantidad(c => Math.max(1, c - 1))} 
              style={{ padding: '8px 12px', background: '#e2ecc8', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: '#4a3319' }}>
              -
            </button>
            <span style={{ padding: '8px 16px', minWidth: '20px', textAlign: 'center', fontWeight: 'bold', alignSelf: 'center' }}>
              {cantidad}
            </span>
            <button 
              onClick={() => setCantidad(c => c + 1)} 
              style={{ padding: '8px 12px', background: '#e2ecc8', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: '#4a3319' }}>
              +
            </button>
          </div>
          
          <button 
            onClick={() => {
              // Despachamos el producto junto con la cantidad seleccionada
              addToCart(producto, cantidad);
              alert(`¡Éxito! Agregaste ${cantidad} unidad(es) de ${producto.nombre} al carrito.`);
              // Opcional: restablecemos el contador a 1 después de añadir
              setCantidad(1); 
            }}
            style={{
              backgroundColor: '#4a3319', color: '#e2ecc8', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
            }}>
            Añadir al Carrito 🛒
          </button>
        </div>
        
        <button onClick={() => navigate('/productos')} style={{ background: 'none', border: 'none', color: '#8d775f', cursor: 'pointer', marginTop: '30px', textDecoration: 'underline', padding: 0 }}>
          ← Volver al catálogo
        </button>
      </div>
    </div>
  );
};

export default DetalleProducto;