import React, { useState } from 'react';
import '../styles/Dashboard.css';
import VacationRequestDialog from './VacationRequestDialog';

const Dashboard = ({ user, onLogout }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Datos hardcoded de solicitudes de vacaciones
  const [vacationRequests, setVacationRequests] = useState([
    {
      id: 1,
      employeeName: 'Juan Pérez',
      startDate: '2025-12-01',
      endDate: '2025-12-15',
      days: 14,
      status: 'pending',
      reason: 'Vacaciones de fin de año'
    },
    {
      id: 2,
      employeeName: 'Ana Martínez',
      startDate: '2025-11-20',
      endDate: '2025-11-25',
      days: 5,
      status: 'approved',
      reason: 'Viaje familiar'
    },
    {
      id: 3,
      employeeName: 'Carlos López',
      startDate: '2025-11-15',
      endDate: '2025-11-18',
      days: 3,
      status: 'rejected',
      reason: 'Asuntos personales'
    }
  ]);

  const handleNewRequest = (newRequest) => {
    setVacationRequests([newRequest, ...vacationRequests]);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { text: 'Pendiente', class: 'status-pending' },
      approved: { text: 'Aprobado', class: 'status-approved' },
      rejected: { text: 'Rechazado', class: 'status-rejected' }
    };

    const config = statusConfig[status];
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h2>Sistema de Vacaciones</h2>
        </div>
        <div className="navbar-user">
          <span className="user-info">
            <strong>{user.name}</strong> ({user.role})
          </span>
          <button onClick={onLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Bienvenido, {user.name}</h1>
          <p>Gestiona las solicitudes de vacaciones de tu equipo</p>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Solicitudes</h3>
            <p className="stat-number">{vacationRequests.length}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pendientes</h3>
            <p className="stat-number">
              {vacationRequests.filter(r => r.status === 'pending').length}
            </p>
          </div>
          <div className="stat-card approved">
            <h3>Aprobadas</h3>
            <p className="stat-number">
              {vacationRequests.filter(r => r.status === 'approved').length}
            </p>
          </div>
          <div className="stat-card rejected">
            <h3>Rechazadas</h3>
            <p className="stat-number">
              {vacationRequests.filter(r => r.status === 'rejected').length}
            </p>
          </div>
        </div>

        <div className="requests-section">
          <h2>Solicitudes de Vacaciones</h2>
          <div className="requests-table">
            <table>
              <thead>
                <tr>
                  <th>Empleado</th>
                  <th>Fecha Inicio</th>
                  <th>Fecha Fin</th>
                  <th>Días</th>
                  <th>Motivo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {vacationRequests.map(request => (
                  <tr key={request.id}>
                    <td>{request.employeeName}</td>
                    <td>{formatDate(request.startDate)}</td>
                    <td>{formatDate(request.endDate)}</td>
                    <td>{request.days}</td>
                    <td>{request.reason}</td>
                    <td>{getStatusBadge(request.status)}</td>
                    <td>
                      <div className="action-buttons">
                        {request.status === 'pending' && user.role !== 'employee' && (
                          <>
                            <button className="btn-approve">Aprobar</button>
                            <button className="btn-reject">Rechazar</button>
                          </>
                        )}
                        {request.status !== 'pending' && (
                          <button className="btn-view">Ver Detalles</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {user.role === 'employee' && (
          <div className="new-request-section">
            <button
              className="btn-new-request"
              onClick={() => setIsDialogOpen(true)}
            >
              + Nueva Solicitud de Vacaciones
            </button>
          </div>
        )}
      </div>

      <VacationRequestDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleNewRequest}
        user={user}
      />
    </div>
  );
};

export default Dashboard;

