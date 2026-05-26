import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 

const Item = ({ producto }) => {
  // 👇 Traemos las nuevas herramientas del contexto unificado de destacados
  const { destacados, toggleDestacado } = useCart();

  // 👇 Evaluamos si el producto actual está en la lista de destacados de forma reactiva
  const esDestacadoCliente = destacados.some((dest) => dest.id === producto.id);

  return (
    <>
      <style>{`
        .tarjeta-producto {
          border: 1px solid #8d775f;
          border-radius: 8px;
          padding: 15px;
          background-color: #faf9f5;
          text-align: center;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), 
                      box-shadow 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          will-change: transform, box-shadow;
        }

        .tarjeta-producto:hover,
        .tarjeta-producto:focus-within {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 14px 28px rgba(74, 51, 25, 0.15), 
                      0 10px 10px rgba(74, 51, 25, 0.1);
        }

        .boton-estrella {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 5px;
          margin: 0;
          transition: transform 0.1s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .boton-estrella:active {
          transform: scale(0.8);
        }
      `}</style>

      <div className="tarjeta-producto">
        <img 
          src={producto.imagen} 
          alt={producto.nombre} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} 
        />
        <h3 style={{ color: '#4a3319', margin: '10px 0' }}>{producto.nombre}</h3>
        
        <div style={{ 
          display: 'flex', 
          justify: 'center', 
          alignItems: 'center', 
          gap: '12px',
          margin: '5px 0' 
        }}>
          <p style={{ fontWeight: 'bold', color: '#4d6040', fontSize: '1.2rem', margin: 0 }}>
            ${producto.precio}
          </p>
          
          {/* BOTÓN INTERACTIVO DE ESTRELLA (Tus estilos originales intactos) */}
          <button 
            type="button"
            className="boton-estrella"
            onClick={() => toggleDestacado(producto)} // 👈 Le pasamos el producto completo al contexto
            title={esDestacadoCliente ? "Quitar de destacados" : "Marcar como destacado"}
            style={{ 
              color: esDestacadoCliente ? '#f39c12' : '#8d775f', // Tu color amarillo (#f39c12) si está seleccionado
              textShadow: esDestacadoCliente ? '0 0 2px rgba(0,0,0,0.3)' : 'none'
            }}
          >
            {esDestacadoCliente ? '★' : '☆'}
          </button>
        </div>
        
        <Link to={`/producto/${producto.id}`} style={{
          backgroundColor: '#4d6040',
          color: '#faf9f5',
          padding: '8px 12px',
          textDecoration: 'none',
          borderRadius: '4px',
          display: 'inline-block',
          marginTop: '10px',
          fontWeight: 'bold'
        }}>
          Ver Detalle
        </Link>
      </div>
    </>
  );
};

export default Item;