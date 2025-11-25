import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        <div className="contact-info">
          <span className="subtitle">Hablemos</span>
          <h2>Contacto</h2>
          <p>
            ¿Tienes alguna duda sobre un producto? ¿Te gustaría un pedido personalizado?
            Escríbeme y estaré encantada de ayudarte.
          </p>
          <ul className="contact-details">
            <li>
              <strong>Instagram:</strong> @nidotextilatelier
            </li>
            <li>
              <strong>Email:</strong> hola@nidotextil.com
            </li>
            <li>
              <strong>WhatsApp:</strong> +34 600 000 000
            </li>
          </ul>
        </div>
        
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
            {status === 'success' && <p className="success-msg">¡Mensaje enviado con éxito!</p>}
            {status === 'error' && <p className="error-msg">Hubo un error, por favor intenta de nuevo.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
