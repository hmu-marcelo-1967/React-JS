// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import AgregarProducto from './pages/AgregarProducto';
import Carrito from './pages/Carrito';
import DetalleProducto from './pages/DetalleProducto';
import Productos from './pages/productos';

function App() {
  return (
    <CartProvider>
      <Router> {/* <-- EL ROUTER SIEMPRE EN EL TOP */}
        <Layout> {/* <-- El Layout (y su Navbar) ahora están ADENTRO del Router */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/producto/:id" element={<DetalleProducto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/agregar" element={<AgregarProducto />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  );
}

export default App;
