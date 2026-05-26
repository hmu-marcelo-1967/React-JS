import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // 👈 Importamos Link para la navegación
import { useCart } from '../context/CartContext';

const Carrito = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  
  // 👇 NUEVO: Estado local para controlar si el cliente ya presionó "Finalizar Compra"
  const [compraFinalizada, setCompraFinalizada] = useState(false);

  // Cálculo del Total General a Pagar
  const totalAPagar = cart.reduce((acumulador, prod) => {
    const precio = Number(prod.precio) || 0;
    const cantidad = Number(prod.cantidad) || 0;
    return acumulador + (precio * cantidad);
  }, 0);

  // 👇 CASO 1: Si el cliente presionó el botón de finalizar compra
  if (compraFinalizada) {
    return (
      <div style={{ padding: '30px', textAlign: 'center', backgroundColor: '#faf9f5', borderRadius: '8px', border: '1px solid #8d775f' }}>
        <h3 style={{ color: '#4d6040', fontSize: '1.8rem', margin: '0 0 10px 0' }}>¡Pedido Recibido con Éxito! 🎉</h3>
        <p style={{ color: '#4a3319', fontSize: '1.1rem', lineHeight: '1.6' }}>
          Muchas gracias por elegir **La Bodeguita**. Tu orden está siendo procesada y nos pondremos en contacto contigo a la brevedad para coordinar el envío y el pago.
        </p>
        <Link to="/productos" onClick={() => setCompraFinalizada(false)} style={{ display: 'inline-block', marginTop: '20px', color: '#4d6040', fontWeight: 'bold', textDecoration: 'underline' }}>
          Volver a la tienda
        </Link>
      </div>
    );
  }

  // 👇 CASO 2: Si el carrito está completamente vacío (Agregamos el Link abajo)
  if (cart.length === 0) {
    return (
      <div style={{ padding: '30px', textAlign: 'center', backgroundColor: '#faf9f5', borderRadius: '8px', border: '1px solid #8d775f' }}>
        <p style={{ color: '#8d775f', fontStyle: 'italic', margin: '0 0 15px 0', fontSize: '1.1rem' }}>
          El carrito está vacío.
        </p>
        {/* 👈 NUEVO: Enlace para redirigir al catálogo */}
        <Link 
          to="/productos" 
          style={{ 
            color: '#4a3319', 
            fontWeight: 'bold', 
            textDecoration: 'underline',
            fontSize: '1rem' 
          }}
        >
          Ir a ver el Catálogo de Productos
        </Link>
      </div>
    );
  }

  // 👇 CASO 3: El carrito tiene productos (Se muestra la lista normal)
  return (
    <div style={{ padding: '20px', backgroundColor: '#faf9f5', borderRadius: '8px', border: '1px solid #8d775f' }}>
      <h3 style={{ color: '#4a3319', borderBottom: '1px solid #8d775f', paddingBottom: '5px' }}>Tu Pedido</h3>
      
      {cart.map((prod) => {
        const precio = Number(prod.precio) || 0;
        const cantidad = Number(prod.cantidad) || 0;
        const subtotal = precio * cantidad;

        return (
          <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2ecc8' }}>
            <div>
              <h4 style={{ margin: 0, color: '#4a3319' }}>{prod.nombre}</h4>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#666' }}>
                Cantidad: <strong>{cantidad}</strong> x ${precio}
              </p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontWeight: 'bold', color: '#4d6040' }}>
                ${subtotal}
              </span>
              <button 
                onClick={() => removeFromCart(prod.id)} 
                style={{ background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer', fontSize: '1.1rem' }}
                title="Eliminar artículo"
              >
                ❌
              </button>
            </div>
          </div>
        );
      })}

      {/* Sección de Totales y Botones de Acción */}
      <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '2px solid #8d775f', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <button 
          onClick={clearCart} 
          style={{ backgroundColor: '#c0392b', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Vaciar Carrito
        </button>
        
        <h4 style={{ margin: 0, color: '#4a3319', fontSize: '1.3rem' }}>
          Total: <span style={{ color: '#4d6040' }}>${totalAPagar}</span>
        </h4>
      </div>

      {/* 👇 NUEVO: Botón principal para Finalizar la Compra */}
      <div style={{ marginTop: '20px', textAlign: 'right' }}>
        <button 
          onClick={() => {
            setCompraFinalizada(true);
            clearCart(); // Opcional: vaciamos el carrito global porque el pedido ya se consolidó
          }}
          style={{ 
            backgroundColor: '#4d6040', // Tu color verde característico
            color: '#faf9f5', 
            border: 'none', 
            padding: '12px 24px', 
            borderRadius: '4px', 
            fontWeight: 'bold', 
            fontSize: '1.1rem', 
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            width: '100%',
            maxWidth: '250px'
          }}
        >
          Finalizar Compra 🚀
        </button>
      </div>
    </div>
  );
};

export default Carrito;