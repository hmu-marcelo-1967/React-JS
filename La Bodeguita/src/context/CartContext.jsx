import React, { createContext, useContext, useState } from 'react';

export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  
  // 👇 Único estado para Destacados (con persistencia en el navegador)
  const [destacados, setDestacados] = useState(() => {
    try {
      const datosLocales = localStorage.getItem('bodeguita_destacados');
      return datosLocales ? JSON.parse(datosLocales) : [];
    } catch (error) {
      console.error("Error al cargar destacados:", error);
      return [];
    }
  });

  // Funciones básicas del carrito
  const addToCart = (item, cantidadASumar = 1) => {
    setCart((prevCart) => {
      const itemExists = prevCart.find((prod) => prod.id === item.id);
      
      const precioLimpio = typeof item.precio === 'string' 
        ? Number(item.precio.replace(/[^0-9.]/g, '')) 
        : Number(item.precio);

      if (itemExists) {
        // Si el producto ya existía, le sumamos las unidades elegidas por el usuario
        return prevCart.map((prod) =>
          prod.id === item.id 
            ? { ...prod, cantidad: prod.cantidad + cantidadASumar } 
            : prod
        );
      }
      
      // Si es un producto nuevo, lo guardamos con la cantidad exacta elegida
      return [...prevCart, { ...item, precio: precioLimpio, cantidad: cantidadASumar }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // 👇 Única función para prender/apagar la estrella de destacados
  const toggleDestacado = (producto) => {
    setDestacados((prevDest) => {
      const existe = prevDest.some((item) => item.id === producto.id);
      let listaActualizada;
      
      if (existe) {
        listaActualizada = prevDest.filter((item) => item.id !== producto.id);
      } else {
        listaActualizada = [...prevDest, producto];
      }
      
      localStorage.setItem('bodeguita_destacados', JSON.stringify(listaActualizada));
      return listaActualizada;
    });
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      clearCart, 
      destacados, // Pasamos solo destacados
      toggleDestacado 
    }}>
      {children}
    </CartContext.Provider>
  );
};