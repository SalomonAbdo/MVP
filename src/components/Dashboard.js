import React, { useState } from 'react';
import '../styles/Dashboard.css';
import VacationRequestDialog from './VacationRequestDialog';
import VacationApprovalDocument from './VacationApprovalDocument';

const Dashboard = ({ user, onLogout }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDocumentOpen, setIsDocumentOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Datos hardcoded de solicitudes de vacaciones
  const [vacationRequests, setVacationRequests] = useState([
    {
      id: 1,
      employeeName: 'Juan Pérez',
      department: 'Operaciones',
      position: 'Colaborador',
      startDate: '2025-12-01',
      endDate: '2025-12-15',
      days: 14,
      status: 'pending',
      reason: 'Vacaciones de fin de año',
      requestedBy: 'employee'
    },
    {
      id: 2,
      employeeName: 'Ana Martínez',
      department: 'Ventas',
      position: 'Colaboradora',
      startDate: '2025-11-20',
      endDate: '2025-11-25',
      days: 5,
      status: 'approved',
      reason: 'Viaje familiar',
      requestedBy: 'employee'
    },
    {
      id: 3,
      employeeName: 'Carlos López',
      department: 'Operaciones',
      position: 'Colaborador',
      startDate: '2025-11-15',
      endDate: '2025-11-18',
      days: 3,
      status: 'rejected',
      reason: 'Asuntos personales',
      requestedBy: 'employee'
    }
  ]);

  // Filtrar solicitudes según el rol del usuario
  const getFilteredRequests = () => {
    if (user.role === 'employee') {
      // Los empleados solo ven sus propias solicitudes
      return vacationRequests.filter(req => req.employeeName === user.name);
    } else if (user.role === 'manager') {
      // Los jefes ven solicitudes de su departamento
      return vacationRequests.filter(req => req.department === 'Operaciones');
    } else if (user.role === 'hr') {
      // RRHH ve todas las solicitudes
      return vacationRequests;
    }
    return [];
  };

  const filteredRequests = getFilteredRequests();

  const handleNewRequest = (newRequest) => {
    const requestWithDetails = {
      ...newRequest,
      department: user.role === 'employee' ? 'Operaciones' : 'Administración',
      position: 'Colaborador',
      requestedBy: user.role
    };
    setVacationRequests([requestWithDetails, ...vacationRequests]);
  };

  const handleApprove = (requestId) => {
    setVacationRequests(vacationRequests.map(req =>
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
  };

  const handleReject = (requestId) => {
    setVacationRequests(vacationRequests.map(req =>
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  const handleViewDocument = (request) => {
    setSelectedRequest(request);
    setIsDocumentOpen(true);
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
          <p>
            {user.role === 'employee' && 'Gestiona tus solicitudes de vacaciones'}
            {user.role === 'manager' && 'Gestiona las solicitudes de vacaciones de tu equipo'}
            {user.role === 'hr' && 'Administra todas las solicitudes de vacaciones de la empresa'}
          </p>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>{user.role === 'employee' ? 'Mis Solicitudes' : 'Total Solicitudes'}</h3>
            <p className="stat-number">{filteredRequests.length}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pendientes</h3>
            <p className="stat-number">
              {filteredRequests.filter(r => r.status === 'pending').length}
            </p>
          </div>
          <div className="stat-card approved">
            <h3>Aprobadas</h3>
            <p className="stat-number">
              {filteredRequests.filter(r => r.status === 'approved').length}
            </p>
          </div>
          <div className="stat-card rejected">
            <h3>Rechazadas</h3>
            <p className="stat-number">
              {filteredRequests.filter(r => r.status === 'rejected').length}
            </p>
          </div>
        </div>

        <div className="requests-section">
          <h2>
            {user.role === 'employee' && 'Mis Solicitudes de Vacaciones'}
            {user.role === 'manager' && 'Solicitudes del Departamento'}
            {user.role === 'hr' && 'Todas las Solicitudes de Vacaciones'}
          </h2>
          <div className="requests-table">
            <table>
              <thead>
                <tr>
                  <th>Empleado</th>
                  {(user.role === 'hr' || user.role === 'manager') && <th>Departamento</th>}
                  <th>Fecha Inicio</th>
                  <th>Fecha Fin</th>
                  <th>Días</th>
                  <th>Motivo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={user.role === 'employee' ? 7 : 8} style={{ textAlign: 'center', padding: '20px' }}>
                      {user.role === 'employee' ? 'No tienes solicitudes de vacaciones' : 'No hay solicitudes pendientes'}
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map(request => (
                    <tr key={request.id}>
                      <td>{request.employeeName}</td>
                      {(user.role === 'hr' || user.role === 'manager') && <td>{request.department}</td>}
                      <td>{formatDate(request.startDate)}</td>
                      <td>{formatDate(request.endDate)}</td>
                      <td>{request.days}</td>
                      <td>{request.reason}</td>
                      <td>{getStatusBadge(request.status)}</td>
                      <td>
                        <div className="action-buttons">
                          {/* Botones para Jefe y RRHH */}
                          {request.status === 'pending' && (user.role === 'manager' || user.role === 'hr') && (
                            <>
                              <button
                                className="btn-approve"
                                onClick={() => handleApprove(request.id)}
                              >
                                Aprobar
                              </button>
                              <button
                                className="btn-reject"
                                onClick={() => handleReject(request.id)}
                              >
                                Rechazar
                              </button>
                            </>
                          )}
                          {/* Botón para ver documento de aprobación */}
                          {request.status === 'approved' && (
                            <button
                              className="btn-view"
                              onClick={() => handleViewDocument(request)}
                            >
                              Ver Documento
                            </button>
                          )}
                          {/* Mensaje para empleado con solicitud pendiente */}
                          {request.status === 'pending' && user.role === 'employee' && (
                            <span className="status-info">En revisión</span>
                          )}
                          {/* Ver detalles para rechazadas */}
                          {request.status === 'rejected' && (
                            <button className="btn-view">Ver Detalles</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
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

      <VacationApprovalDocument
        isOpen={isDocumentOpen}
        onClose={() => setIsDocumentOpen(false)}
        request={selectedRequest}
      />
    </div>
  );
};

export default Dashboard;

