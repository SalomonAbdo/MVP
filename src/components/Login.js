
import React, { useState } from 'react';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Datos hardcoded de usuarios para el MVP
    const users = [
      {
        id: 1,
        email: 'admin@empresa.com',
        password: 'admin123',
        role: 'admin',
        name: 'Administrador Sistema'
      },
      {
        id: 2,
        email: 'empleado@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Juan Pérez'
      },
      {
        id: 3,
        email: 'manager@empresa.com',
        password: 'manager123',
        role: 'manager',
        name: 'María González'
      }
    ];

    const user = users.find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    if (user) {
      onLogin(user);
    } else {
      setError('Credenciales incorrectas. Por favor, intenta de nuevo.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Sistema de Gestión de Vacaciones</h1>
          <p>Inicia sesión para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="ejemplo@empresa.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Iniciar Sesión
          </button>
        </form>

        <div className="demo-credentials">
          <h3>Credenciales de Prueba:</h3>
          <div className="credential-item">
            <strong>Admin:</strong> admin@empresa.com / admin123
          </div>
          <div className="credential-item">
            <strong>Empleado:</strong> empleado@empresa.com / empleado123
          </div>
          <div className="credential-item">
            <strong>Manager:</strong> manager@empresa.com / manager123
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

