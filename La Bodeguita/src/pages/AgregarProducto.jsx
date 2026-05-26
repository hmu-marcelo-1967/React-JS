import React, { useState } from 'react';

const AgregarProducto = () => {
  const [formData, setFormData] = useState({
    nombre: '', precio: '', categoria: 'Vinos', destacado: false, imagen: '', descripcion: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Producto nuevo a enviar al inventario:", formData);
    alert(`¡Producto "${formData.nombre}" registrado con éxito! (Ver datos en consola de desarrollador)`);
    setFormData({ nombre: '', precio: '', categoria: 'Vinos', destacado: false, imagen: '', descripcion: '' });
  };

  const inputStyle = { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #8d775f', boxSizing: 'border-box' };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: '#faf9f5', padding: '30px', borderRadius: '8px', border: '1px solid #8d775f' }}>
      <h2 style={{ color: '#4a3319', marginTop: 0, textAlign: 'center' }}>Dar de Alta Producto</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nombre:</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Precio ($):</label>
          <input type="number" name="precio" value={formData.precio} onChange={handleChange} required style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Categoría:</label>
          <select name="categoria" value={formData.categoria} onChange={handleChange} style={inputStyle}>
            <option value="Vinos">Vinos</option>
            <option value="Cervezas">Cervezas</option>
            <option value="Destilados">Destilados</option>
            <option value="Espumantes">Espumantes</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>URL de la Imagen:</label>
          <input type="url" name="imagen" value={formData.imagen} onChange={handleChange} placeholder="https://example.com/foto.jpg" required style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Descripción:</label>
          <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" required style={inputStyle}></textarea>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" name="destacado" checked={formData.destacado} onChange={handleChange} id="destacado" />
          <label htmlFor="destacado" style={{ fontWeight: 'bold', cursor: 'pointer' }}>¿Es un producto destacado?</label>
        </div>
        <button type="submit" style={{ backgroundColor: '#4d6040', color: '#faf9f5', border: 'none', padding: '12px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', marginTop: '10px' }}>
          Guardar Producto
        </button>
      </form>
    </div>
  );
};

export default AgregarProducto;