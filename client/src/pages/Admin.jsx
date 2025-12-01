import React, { useState } from 'react';
import axios from 'axios';
import './Admin.css';

const Admin = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image: null
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    data.append('image', formData.image);

    try {
      await axios.post('http://localhost:5000/api/products', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Producto agregado exitosamente!');
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        image: null
      });
    } catch (error) {
      console.error('Error adding product:', error);
      setMessage('Error al agregar el producto.');
    }
  };

  return (
    <div className="admin-container">
      <h2>Panel de Administración</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-group">
          <label>Nombre del Producto:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Descripción:</label>
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Precio:</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Categoría:</label>
          <input type="text" name="category" value={formData.category} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Stock:</label>
          <input type="number" name="stock" value={formData.stock} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Imagen:</label>
          <input type="file" name="image" onChange={handleChange} accept="image/*" />
        </div>
        <button type="submit" className="btn-submit">Agregar Producto</button>
      </form>
    </div>
  );
};

export default Admin;
