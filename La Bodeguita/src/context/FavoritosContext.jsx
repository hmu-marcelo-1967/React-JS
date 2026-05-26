import React, { createContext, useState, useEffect } from 'react';

export const FavoritosContext = createContext();

export const FavoritosProvider = ({ children }) => {
  // Inicializamos el estado leyendo desde localStorage para que no se borre al recargar la página
  const [favoritos, setFavoritos] = useState(() => {
    const guardados = localStorage.getItem('bodeguita_favoritos');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem('bodeguita_favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  // Función para agregar o quitar el producto (Toggle)
  const toggleFavorito = (id) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};