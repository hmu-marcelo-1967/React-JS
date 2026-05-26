import React, { useState, useEffect } from 'react';
import Item from '../components/Item';
import { useCart } from '../context/CartContext';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('todos'); // 'todos' o 'destacados'
  
  // Traemos la lista de destacados del contexto global
  const { destacados } = useCart();

  useEffect(() => {
    fetch('/data/productos.json')
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error al buscar productos:", err));
  }, []);

  // Filtramos comparando los productos del JSON con los destacados del contexto
  const productosFiltrados = filtro === 'destacados' 
    ? productos.filter(p => destacados.some(dest => dest.id === p.id)) 
    : productos;

  return (
    <div>
      <h2 style={{ color: '#4a3319', borderBottom: '2px solid #8d775f', paddingBottom: '10px' }}>Nuestro Catálogo</h2>
      
      {/* Selector de Filtros */}
      <div style={{ margin: '20px 0', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => setFiltro('todos')} 
          style={{
            backgroundColor: filtro === 'todos' ? '#4a3319' : '#e2ecc8',
            color: filtro === 'todos' ? '#e2ecc8' : '#4a3319',
            border: '1px solid #4a3319', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
          }}>
          Todos los Productos
        </button>
        <button 
          onClick={() => setFiltro('destacados')} 
          style={{
            backgroundColor: filtro === 'destacados' ? '#4a3319' : '#e2ecc8',
            color: filtro === 'destacados' ? '#e2ecc8' : '#4a3319',
            border: '1px solid #4a3319', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
          }}>
          ⭐ Productos Destacados
        </button>
      </div>

      {/* Grid de Renderizado */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((prod) => (
            <Item key={prod.id} producto={prod} />
          ))
        ) : (
          <p style={{ color: '#8d775f', fontStyle: 'italic', gridColumn: '1 / -1', marginTop: '10px' }}>
            No has seleccionado ningún producto destacado todavía.
          </p>
        )}
      </div>
    </div>
  );
};

export default Productos;