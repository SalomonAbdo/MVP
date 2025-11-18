import React, { useState } from 'react';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulación de carga para mejor UX
    await new Promise(resolve => setTimeout(resolve, 500));

    // Datos hardcoded de usuarios para el MVP
    const users = [
      // Recursos Humanos
      {
        id: 1,
        email: 'rrhh@empresa.com',
        password: 'rrhh123',
        role: 'hr',
        name: 'María González',
        department: 'Recursos Humanos',
        position: 'Jefe de RR.HH.'
      },

      // Jefe de Operaciones
      {
        id: 2,
        email: 'jefe.operaciones@empresa.com',
        password: 'manager123',
        role: 'manager',
        name: 'Roberto Sánchez',
        department: 'Operaciones',
        position: 'Jefe de Departamento'
      },

      // Jefe de Ventas
      {
        id: 3,
        email: 'jefe.ventas@empresa.com',
        password: 'manager123',
        role: 'manager',
        name: 'Laura Ramírez',
        department: 'Ventas',
        position: 'Jefe de Departamento'
      },

      // Jefe de IT
      {
        id: 4,
        email: 'jefe.it@empresa.com',
        password: 'manager123',
        role: 'manager',
        name: 'Carlos Mendoza',
        department: 'Tecnología',
        position: 'Jefe de Departamento'
      },

      // Empleados de Operaciones
      {
        id: 5,
        email: 'juan.perez@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Juan Pérez',
        department: 'Operaciones',
        position: 'Colaborador'
      },
      {
        id: 6,
        email: 'carlos.lopez@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Carlos López',
        department: 'Operaciones',
        position: 'Colaborador'
      },

      // Empleados de Ventas
      {
        id: 7,
        email: 'ana.martinez@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Ana Martínez',
        department: 'Ventas',
        position: 'Colaboradora'
      },
      {
        id: 8,
        email: 'pedro.garcia@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Pedro García',
        department: 'Ventas',
        position: 'Colaborador'
      },

      // Empleados de IT
      {
        id: 9,
        email: 'lucia.torres@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Lucía Torres',
        department: 'Tecnología',
        position: 'Desarrolladora'
      },
      {
        id: 10,
        email: 'miguel.silva@empresa.com',
        password: 'empleado123',
        role: 'employee',
        name: 'Miguel Silva',
        department: 'Tecnología',
        position: 'Desarrollador'
      }
    ];

    const user = users.find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    setIsLoading(false);

    if (user) {
      onLogin(user);
    } else {
      setError('Credenciales incorrectas. Por favor, intenta de nuevo.');
    }
  };

  const fillCredentials = (email, password) => {
    setCredentials({ email, password });
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="login-icon">🏢</div>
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
              disabled={isLoading}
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
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Iniciando sesión...
              </>
            ) : (
              <>
                <span className="login-icon">🔐</span>
                Iniciar Sesión
              </>
            )}
          </button>
        </form>

        <div className="demo-credentials">
          <h3>📋 Credenciales de Prueba:</h3>
          <div
            className="credential-item clickable"
            onClick={() => fillCredentials('rrhh@empresa.com', 'rrhh123')}
            title="Click para usar estas credenciales"
          >
            <strong>RR.HH.:</strong> rrhh@empresa.com / rrhh123
          </div>
          <div
            className="credential-item clickable"
            onClick={() => fillCredentials('jefe.operaciones@empresa.com', 'manager123')}
            title="Click para usar estas credenciales"
          >
            <strong>Jefe Operaciones:</strong> jefe.operaciones@empresa.com / manager123
          </div>
          <div
            className="credential-item clickable"
            onClick={() => fillCredentials('juan.perez@empresa.com', 'empleado123')}
            title="Click para usar estas credenciales"
          >
            <strong>Empleado:</strong> juan.perez@empresa.com / empleado123
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

