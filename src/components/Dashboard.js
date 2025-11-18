import React, { useState } from 'react';
import '../styles/Dashboard.css';
import VacationRequestDialog from './VacationRequestDialog';
import VacationApprovalDocument from './VacationApprovalDocument';
import Modal from './Modal';

const Dashboard = ({ user, onLogout }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDocumentOpen, setIsDocumentOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Estados para modales
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'info',
    title: '',
    content: null,
    actions: null
  });

  // Estados para confirmaciones
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    type: 'question',
    title: '',
    content: null,
    onConfirm: null
  });

  // Estado para el modal de rechazo con input
  const [rejectState, setRejectState] = useState({
    isOpen: false,
    request: null,
    reason: ''
  });

  // Datos hardcoded de solicitudes de vacaciones
  const [vacationRequests, setVacationRequests] = useState([
    // Solicitudes de Operaciones
    {
      id: 1,
      employeeName: 'Juan Pérez',
      employeeId: 5,
      department: 'Operaciones',
      position: 'Colaborador',
      startDate: '2025-12-01',
      endDate: '2025-12-15',
      days: 14,
      status: 'pending',
      reason: 'Vacaciones de fin de año',
      vacationType: 'Vacaciones Anuales',
      requestedBy: 'employee',
      createdAt: '2025-11-10T10:30:00',
      history: [
        { action: 'created', date: '2025-11-10T10:30:00', by: 'Juan Pérez', role: 'Colaborador' }
      ]
    },
    {
      id: 2,
      employeeName: 'Carlos López',
      employeeId: 6,
      department: 'Operaciones',
      position: 'Colaborador',
      startDate: '2025-12-10',
      endDate: '2025-12-12',
      days: 3,
      status: 'rejected',
      reason: 'Asuntos personales',
      vacationType: 'Vacaciones Anuales',
      requestedBy: 'employee',
      createdAt: '2025-11-08T11:45:00',
      rejectedBy: 'Roberto Sánchez',
      rejectedAt: '2025-11-09T16:30:00',
      rejectionReason: 'Periodo de alta demanda operacional. Se sugiere reprogramar para diciembre.',
      history: [
        { action: 'created', date: '2025-11-08T11:45:00', by: 'Carlos López', role: 'Colaborador' },
        { action: 'rejected', date: '2025-11-09T16:30:00', by: 'Roberto Sánchez', role: 'Jefe de Operaciones', comment: 'Periodo de alta demanda operacional. Se sugiere reprogramar para diciembre.' }
      ]
    },
    {
      id: 3,
      employeeName: 'Carlos López',
      employeeId: 6,
      department: 'Operaciones',
      position: 'Colaborador',
      startDate: '2025-11-25',
      endDate: '2025-11-27',
      days: 3,
      status: 'approved',
      reason: 'Viaje familiar por Acción de Gracias',
      vacationType: 'Días Personales',
      requestedBy: 'employee',
      createdAt: '2025-11-01T08:20:00',
      approvedBy: 'Roberto Sánchez',
      approvedAt: '2025-11-02T10:15:00',
      history: [
        { action: 'created', date: '2025-11-01T08:20:00', by: 'Carlos López', role: 'Colaborador' },
        { action: 'approved', date: '2025-11-02T10:15:00', by: 'Roberto Sánchez', role: 'Jefe de Operaciones' }
      ]
    },

    // Solicitudes de Ventas
    {
      id: 4,
      employeeName: 'Ana Martínez',
      employeeId: 7,
      department: 'Ventas',
      position: 'Colaboradora',
      startDate: '2025-11-20',
      endDate: '2025-11-25',
      days: 5,
      status: 'approved',
      reason: 'Viaje familiar',
      vacationType: 'Días Personales',
      requestedBy: 'employee',
      createdAt: '2025-11-05T09:15:00',
      approvedBy: 'Laura Ramírez',
      approvedAt: '2025-11-06T14:20:00',
      history: [
        { action: 'created', date: '2025-11-05T09:15:00', by: 'Ana Martínez', role: 'Colaboradora' },
        { action: 'approved', date: '2025-11-06T14:20:00', by: 'Laura Ramírez', role: 'Jefe de Ventas' }
      ]
    },
    {
      id: 5,
      employeeName: 'Pedro García',
      employeeId: 8,
      department: 'Ventas',
      position: 'Colaborador',
      startDate: '2025-12-20',
      endDate: '2025-12-31',
      days: 11,
      status: 'pending',
      reason: 'Vacaciones de fin de año con familia',
      vacationType: 'Vacaciones Anuales',
      requestedBy: 'employee',
      createdAt: '2025-11-15T14:30:00',
      history: [
        { action: 'created', date: '2025-11-15T14:30:00', by: 'Pedro García', role: 'Colaborador' }
      ]
    },
    {
      id: 6,
      employeeName: 'Ana Martínez',
      employeeId: 7,
      department: 'Ventas',
      position: 'Colaboradora',
      startDate: '2026-01-10',
      endDate: '2026-01-12',
      days: 3,
      status: 'pending',
      reason: 'Asuntos médicos',
      vacationType: 'Días Personales',
      requestedBy: 'employee',
      createdAt: '2025-11-18T10:00:00',
      history: [
        { action: 'created', date: '2025-11-18T10:00:00', by: 'Ana Martínez', role: 'Colaboradora' }
      ]
    },

    // Solicitudes de Tecnología
    {
      id: 7,
      employeeName: 'Lucía Torres',
      employeeId: 9,
      department: 'Tecnología',
      position: 'Desarrolladora',
      startDate: '2025-12-23',
      endDate: '2026-01-02',
      days: 10,
      status: 'pending',
      reason: 'Vacaciones de Navidad y Año Nuevo',
      vacationType: 'Vacaciones Anuales',
      requestedBy: 'employee',
      createdAt: '2025-11-12T09:00:00',
      history: [
        { action: 'created', date: '2025-11-12T09:00:00', by: 'Lucía Torres', role: 'Desarrolladora' }
      ]
    },
    {
      id: 8,
      employeeName: 'Miguel Silva',
      employeeId: 10,
      department: 'Tecnología',
      position: 'Desarrollador',
      startDate: '2025-11-22',
      endDate: '2025-11-24',
      days: 3,
      status: 'approved',
      reason: 'Compensación de horas extras',
      vacationType: 'Compensación de Horas Extras',
      requestedBy: 'employee',
      createdAt: '2025-11-08T16:45:00',
      approvedBy: 'Carlos Mendoza',
      approvedAt: '2025-11-09T09:30:00',
      history: [
        { action: 'created', date: '2025-11-08T16:45:00', by: 'Miguel Silva', role: 'Desarrollador' },
        { action: 'approved', date: '2025-11-09T09:30:00', by: 'Carlos Mendoza', role: 'Jefe de IT' }
      ]
    },
    {
      id: 9,
      employeeName: 'Lucía Torres',
      employeeId: 9,
      department: 'Tecnología',
      position: 'Desarrolladora',
      startDate: '2025-11-28',
      endDate: '2025-11-29',
      days: 2,
      status: 'cancelled',
      reason: 'Asuntos personales',
      vacationType: 'Días Personales',
      requestedBy: 'employee',
      createdAt: '2025-11-10T11:20:00',
      cancelledBy: 'Lucía Torres',
      cancelledAt: '2025-11-14T15:30:00',
      history: [
        { action: 'created', date: '2025-11-10T11:20:00', by: 'Lucía Torres', role: 'Desarrolladora' },
        { action: 'cancelled', date: '2025-11-14T15:30:00', by: 'Lucía Torres', role: 'Desarrolladora' }
      ]
    }
  ]);

  const [editingRequest, setEditingRequest] = useState(null);

  // Filtrar solicitudes según el rol del usuario
  const getFilteredRequests = () => {
    if (user.role === 'employee') {
      // Los empleados solo ven sus propias solicitudes
      return vacationRequests.filter(req => req.employeeName === user.name);
    } else if (user.role === 'manager') {
      // Los jefes solo ven las solicitudes de su departamento
      return vacationRequests.filter(req => req.department === user.department);
    } else if (user.role === 'hr') {
      // RR.HH. ve todas las solicitudes de toda la empresa
      return vacationRequests;
    }
    return [];
  };

  const filteredRequests = getFilteredRequests();

  const handleNewRequest = (newRequest) => {
    const requestWithDetails = {
      ...newRequest,
      employeeId: user.id,
      department: user.department,
      position: user.position,
      requestedBy: user.role,
      createdAt: new Date().toISOString(),
      history: [
        {
          action: 'created',
          date: new Date().toISOString(),
          by: user.name,
          role: user.position
        }
      ]
    };
    setVacationRequests([requestWithDetails, ...vacationRequests]);
  };

  const handleUpdateRequest = (updatedRequest) => {
    const requestWithHistory = {
      ...updatedRequest,
      history: [
        ...updatedRequest.history,
        {
          action: 'modified',
          date: new Date().toISOString(),
          by: user.name,
          role: getRoleTitle()
        }
      ]
    };
    setVacationRequests(vacationRequests.map(req =>
      req.id === updatedRequest.id ? requestWithHistory : req
    ));
    setEditingRequest(null);
  };

  const handleEditRequest = (request) => {
    if (request.status === 'pending' && user.role === 'employee') {
      setEditingRequest(request);
      setIsDialogOpen(true);
    }
  };

  const handleCancelRequest = (requestId) => {
    const request = vacationRequests.find(req => req.id === requestId);

    setConfirmState({
      isOpen: true,
      type: 'warning',
      title: 'Cancelar Solicitud de Vacaciones',
      content: (
        <div>
          <div className="modal-section-title">
            <span>📋</span> Detalles de la solicitud
          </div>
          <div className="modal-info-section">
            <div className="modal-info-row">
              <span className="modal-info-icon">📅</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Período</div>
                <div className="modal-info-value">{formatDate(request.startDate)} - {formatDate(request.endDate)}</div>
              </div>
            </div>
            <div className="modal-info-row">
              <span className="modal-info-icon">⏰</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Días</div>
                <div className="modal-info-value">{request.days} días</div>
              </div>
            </div>
            <div className="modal-info-row">
              <span className="modal-info-icon">📋</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Tipo</div>
                <div className="modal-info-value">{request.vacationType}</div>
              </div>
            </div>
          </div>

          <div className="modal-highlight-box error">
            <div className="modal-highlight-text">
              ⚠️ ¿Está seguro que desea cancelar esta solicitud? Esta acción no se puede deshacer.
            </div>
          </div>
        </div>
      ),
      onConfirm: () => {
        const updatedRequest = {
          ...request,
          status: 'cancelled',
          cancelledBy: user.name,
          cancelledAt: new Date().toISOString(),
          history: [
            ...request.history,
            {
              action: 'cancelled',
              date: new Date().toISOString(),
              by: user.name,
              role: getRoleTitle()
            }
          ]
        };
        setVacationRequests(vacationRequests.map(req =>
          req.id === requestId ? updatedRequest : req
        ));

        setConfirmState({ isOpen: false, type: 'question', title: '', content: null, onConfirm: null });

        // Mostrar modal de confirmación
        setModalState({
          isOpen: true,
          type: 'success',
          title: 'Solicitud Cancelada',
          content: (
            <div>
              <div className="modal-info-section">
                <div className="modal-info-row">
                  <span className="modal-info-icon">📅</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Período</div>
                    <div className="modal-info-value">{formatDate(request.startDate)} - {formatDate(request.endDate)}</div>
                  </div>
                </div>
                <div className="modal-info-row">
                  <span className="modal-info-icon">⏰</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Días</div>
                    <div className="modal-info-value">{request.days} días</div>
                  </div>
                </div>
              </div>

              <div className="modal-highlight-box success">
                <div className="modal-highlight-text">
                  ✓ Su solicitud de vacaciones ha sido cancelada exitosamente. Puede crear una nueva solicitud cuando lo necesite.
                </div>
              </div>
            </div>
          ),
          actions: null
        });
      }
    });
  };

  const handleApprove = (requestId) => {
    const request = vacationRequests.find(req => req.id === requestId);

    setConfirmState({
      isOpen: true,
      type: 'question',
      title: '¿Aprobar solicitud de vacaciones?',
      content: (
        <div>
          <div className="modal-info-row">
            <span className="modal-info-icon">👤</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Empleado</div>
              <div className="modal-info-value">{request.employeeName}</div>
            </div>
          </div>
          <div className="modal-info-row">
            <span className="modal-info-icon">🏢</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Departamento</div>
              <div className="modal-info-value">{request.department}</div>
            </div>
          </div>
          <div className="modal-info-row">
            <span className="modal-info-icon">📋</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Tipo de vacación</div>
              <div className="modal-info-value">{request.vacationType}</div>
            </div>
          </div>
          <div className="modal-info-row">
            <span className="modal-info-icon">📅</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Período</div>
              <div className="modal-info-value">{formatDate(request.startDate)} - {formatDate(request.endDate)}</div>
            </div>
          </div>
          <div className="modal-info-row">
            <span className="modal-info-icon">⏰</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Total de días</div>
              <div className="modal-info-value">{request.days} días</div>
            </div>
          </div>
          <div className="modal-info-row">
            <span className="modal-info-icon">📝</span>
            <div className="modal-info-content">
              <div className="modal-info-label">Motivo</div>
              <div className="modal-info-value">{request.reason}</div>
            </div>
          </div>
        </div>
      ),
      onConfirm: () => {
        const updatedRequest = {
          ...request,
          status: 'approved',
          approvedBy: user.name,
          approvedAt: new Date().toISOString(),
          history: [
            ...request.history,
            {
              action: 'approved',
              date: new Date().toISOString(),
              by: user.name,
              role: getRoleTitle()
            }
          ]
        };
        setVacationRequests(vacationRequests.map(req =>
          req.id === requestId ? updatedRequest : req
        ));

        setConfirmState({ isOpen: false, type: 'question', title: '', content: null, onConfirm: null });

        // Mostrar modal de éxito
        setModalState({
          isOpen: true,
          type: 'success',
          title: 'Solicitud Aprobada Exitosamente',
          content: (
            <div>
              <div className="modal-info-section">
                <div className="modal-info-row">
                  <span className="modal-info-icon">👤</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Empleado</div>
                    <div className="modal-info-value">{request.employeeName}</div>
                  </div>
                </div>
                <div className="modal-info-row">
                  <span className="modal-info-icon">🏢</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Departamento</div>
                    <div className="modal-info-value">{request.department}</div>
                  </div>
                </div>
                <div className="modal-info-row">
                  <span className="modal-info-icon">📋</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Tipo</div>
                    <div className="modal-info-value">{request.vacationType}</div>
                  </div>
                </div>
              </div>

              <div className="modal-divider"></div>

              <div className="modal-section-title">
                <span>📅</span> Período Aprobado
              </div>
              <div className="modal-info-section">
                <div className="modal-info-row">
                  <span className="modal-info-icon">📆</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Inicio</div>
                    <div className="modal-info-value">{formatDate(request.startDate)}</div>
                  </div>
                </div>
                <div className="modal-info-row">
                  <span className="modal-info-icon">📆</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Fin</div>
                    <div className="modal-info-value">{formatDate(request.endDate)}</div>
                  </div>
                </div>
                <div className="modal-info-row">
                  <span className="modal-info-icon">⏰</span>
                  <div className="modal-info-content">
                    <div className="modal-info-label">Total</div>
                    <div className="modal-info-value">{request.days} días</div>
                  </div>
                </div>
              </div>

              <div className="modal-highlight-box success">
                <div className="modal-highlight-text">
                  ✅ El empleado ha sido notificado y puede descargar el documento de aprobación desde su panel.
                </div>
              </div>
            </div>
          ),
          actions: null
        });
      }
    });
  };

  const handleReject = (requestId) => {
    const request = vacationRequests.find(req => req.id === requestId);
    setRejectState({
      isOpen: true,
      request: request,
      reason: ''
    });
  };

  const confirmReject = () => {
    if (!rejectState.reason.trim()) {
      return;
    }

    const request = rejectState.request;
    const updatedRequest = {
      ...request,
      status: 'rejected',
      rejectedBy: user.name,
      rejectedAt: new Date().toISOString(),
      rejectionReason: rejectState.reason.trim(),
      history: [
        ...request.history,
        {
          action: 'rejected',
          date: new Date().toISOString(),
          by: user.name,
          role: getRoleTitle(),
          comment: rejectState.reason.trim()
        }
      ]
    };

    setVacationRequests(vacationRequests.map(req =>
      req.id === request.id ? updatedRequest : req
    ));

    setRejectState({ isOpen: false, request: null, reason: '' });

    // Mostrar modal de confirmación
    setModalState({
      isOpen: true,
      type: 'reject',
      title: 'Solicitud Rechazada',
      content: (
        <div>
          <div className="modal-info-section">
            <div className="modal-info-row">
              <span className="modal-info-icon">👤</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Empleado</div>
                <div className="modal-info-value">{request.employeeName}</div>
              </div>
            </div>
            <div className="modal-info-row">
              <span className="modal-info-icon">📅</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Período</div>
                <div className="modal-info-value">{formatDate(request.startDate)} - {formatDate(request.endDate)}</div>
              </div>
            </div>
            <div className="modal-info-row">
              <span className="modal-info-icon">⏰</span>
              <div className="modal-info-content">
                <div className="modal-info-label">Días solicitados</div>
                <div className="modal-info-value">{request.days} días</div>
              </div>
            </div>
          </div>

          <div className="modal-divider"></div>

          <div className="modal-section-title">
            <span>📝</span> Motivo del Rechazo
          </div>
          <div className="modal-highlight-box error">
            <div className="modal-highlight-text">
              "{rejectState.reason.trim()}"
            </div>
          </div>

          <div className="modal-highlight-box info">
            <div className="modal-highlight-text">
              💡 El empleado ha sido notificado del rechazo y podrá ver los detalles en su panel.
            </div>
          </div>
        </div>
      ),
      actions: null
    });
  };

  const handleViewDocument = (request) => {
    setSelectedRequest(request);
    setIsDocumentOpen(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { text: 'Pendiente', class: 'status-pending', icon: '⏳' },
      approved: { text: 'Aprobado', class: 'status-approved', icon: '✓' },
      rejected: { text: 'Rechazado', class: 'status-rejected', icon: '✗' },
      cancelled: { text: 'Cancelado', class: 'status-cancelled', icon: '⊘' }
    };

    const config = statusConfig[status];
    return (
      <span className={`status-badge ${config.class}`}>
        <span className="status-icon">{config.icon}</span>
        {config.text}
      </span>
    );
  };

  const getRoleTitle = () => {
    // Retorna la posición del usuario directamente
    return user.position || (user.role === 'employee' ? 'Colaborador' : user.role === 'manager' ? 'Jefe de Departamento' : 'Recursos Humanos');
  };

  const stats = {
    total: filteredRequests.length,
    pending: filteredRequests.filter(r => r.status === 'pending').length,
    approved: filteredRequests.filter(r => r.status === 'approved').length,
    rejected: filteredRequests.filter(r => r.status === 'rejected').length,
    cancelled: filteredRequests.filter(r => r.status === 'cancelled').length
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand">
            <div className="brand-icon">📅</div>
            <h2>Sistema de Gestión de Vacaciones</h2>
          </div>
          <div className="navbar-user">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{getRoleTitle()}</span>
            </div>
            <button onClick={onLogout} className="logout-button">
              <span className="logout-icon">🚪</span>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1>¡Bienvenido, {user.name}! 👋</h1>
            <p>
              {user.role === 'employee' && `Departamento: ${user.department} - Gestiona tus solicitudes de vacaciones y días libres`}
              {user.role === 'manager' && `Gestiona las solicitudes de vacaciones del departamento de ${user.department}`}
              {user.role === 'hr' && 'Administra todas las solicitudes de vacaciones de la empresa'}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-total">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{user.role === 'employee' ? 'Mis Solicitudes' : 'Total Solicitudes'}</h3>
              <p className="stat-number">{stats.total}</p>
            </div>
          </div>
          <div className="stat-card stat-pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>Pendientes</h3>
              <p className="stat-number">{stats.pending}</p>
            </div>
          </div>
          <div className="stat-card stat-approved">
            <div className="stat-icon">✓</div>
            <div className="stat-content">
              <h3>Aprobadas</h3>
              <p className="stat-number">{stats.approved}</p>
            </div>
          </div>
          <div className="stat-card stat-rejected">
            <div className="stat-icon">✗</div>
            <div className="stat-content">
              <h3>Rechazadas</h3>
              <p className="stat-number">{stats.rejected}</p>
            </div>
          </div>
        </div>

        {/* Requests Section */}
        <div className="requests-section">
          <div className="section-header">
            <div className="section-title">
              <div className="title-icon">📋</div>
              <h2>
                {user.role === 'employee' && 'Mis Solicitudes de Vacaciones'}
                {user.role === 'manager' && `Solicitudes del Departamento de ${user.department}`}
                {user.role === 'hr' && 'Todas las Solicitudes de Vacaciones'}
              </h2>
            </div>
            {user.role === 'employee' && (
              <button className="btn-new-request" onClick={() => setIsDialogOpen(true)}>
                <span className="btn-icon">➕</span>
                Nueva Solicitud
              </button>
            )}
          </div>

          <div className="table-container">
            <table className="requests-table">
              <thead>
                <tr>
                  <th>Empleado</th>
                  {(user.role === 'hr' || user.role === 'manager') && <th>Departamento</th>}
                  {(user.role === 'hr' || user.role === 'manager') && <th>Tipo</th>}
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
                    <td colSpan="9" className="empty-state">
                      <div className="empty-icon">📭</div>
                      <p>
                        {user.role === 'employee' && 'No tienes solicitudes de vacaciones'}
                        {user.role === 'manager' && `No hay solicitudes en el departamento de ${user.department}`}
                        {user.role === 'hr' && 'No hay solicitudes de vacaciones en el sistema'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map(request => (
                    <tr key={request.id} className="table-row">
                      <td>
                        <div className="employee-cell">
                          <div className="employee-avatar">
                            {request.employeeName.charAt(0).toUpperCase()}
                          </div>
                          <span>{request.employeeName}</span>
                        </div>
                      </td>
                      {(user.role === 'hr' || user.role === 'manager') && (
                        <td>
                          <span className="department-tag">{request.department}</span>
                        </td>
                      )}
                      {(user.role === 'hr' || user.role === 'manager') && (
                        <td>{request.vacationType}</td>
                      )}
                      <td>{formatDate(request.startDate)}</td>
                      <td>{formatDate(request.endDate)}</td>
                      <td>
                        <span className="days-badge">{request.days} días</span>
                      </td>
                      <td>
                        <div className="reason-text">{request.reason}</div>
                      </td>
                      <td>{getStatusBadge(request.status)}</td>
                      <td>
                        <div className="action-buttons">
                          {/* Acciones para colaboradores */}
                          {user.role === 'employee' && request.status === 'pending' && (
                            <>
                              <button
                                className="btn-action btn-edit"
                                onClick={() => handleEditRequest(request)}
                                title="Modificar solicitud"
                              >
                                ✎
                              </button>
                              <button
                                className="btn-action btn-cancel"
                                onClick={() => handleCancelRequest(request.id)}
                                title="Cancelar solicitud"
                              >
                                ⊘
                              </button>
                            </>
                          )}

                          {/* Acciones para jefes y RR.HH. */}
                          {request.status === 'pending' && (user.role === 'manager' || user.role === 'hr') && (
                            <>
                              <button
                                className="btn-action btn-approve"
                                onClick={() => handleApprove(request.id)}
                                title="Aprobar solicitud"
                              >
                                ✓
                              </button>
                              <button
                                className="btn-action btn-reject"
                                onClick={() => handleReject(request.id)}
                                title="Rechazar solicitud"
                              >
                                ✗
                              </button>
                            </>
                          )}

                          {/* Ver documento para solicitudes aprobadas */}
                          {request.status === 'approved' && (
                            <button
                              className="btn-action btn-view"
                              onClick={() => handleViewDocument(request)}
                              title="Ver documento de aprobación"
                            >
                              📄
                            </button>
                          )}

                          {/* Ver motivo de rechazo */}
                          {request.status === 'rejected' && (
                            <button
                              className="btn-action btn-details"
                              onClick={() => {
                                const rejectionDate = new Date(request.rejectedAt).toLocaleString('es-ES', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                });

                                setModalState({
                                  isOpen: true,
                                  type: 'info',
                                  title: 'Detalles de Solicitud Rechazada',
                                  content: (
                                    <div>
                                      <div className="modal-section-title">
                                        <span>👤</span> Información del Empleado
                                      </div>
                                      <div className="modal-info-section">
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">👤</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Empleado</div>
                                            <div className="modal-info-value">{request.employeeName}</div>
                                          </div>
                                        </div>
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">🏢</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Departamento</div>
                                            <div className="modal-info-value">{request.department}</div>
                                          </div>
                                        </div>
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">📋</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Tipo</div>
                                            <div className="modal-info-value">{request.vacationType}</div>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="modal-divider"></div>

                                      <div className="modal-section-title">
                                        <span>📅</span> Período Solicitado
                                      </div>
                                      <div className="modal-info-section">
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">📆</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Inicio</div>
                                            <div className="modal-info-value">{formatDate(request.startDate)}</div>
                                          </div>
                                        </div>
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">📆</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Fin</div>
                                            <div className="modal-info-value">{formatDate(request.endDate)}</div>
                                          </div>
                                        </div>
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">⏰</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Total</div>
                                            <div className="modal-info-value">{request.days} días</div>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="modal-divider"></div>

                                      <div className="modal-section-title">
                                        <span>📝</span> Motivo Original
                                      </div>
                                      <div className="modal-highlight-box info">
                                        <div className="modal-highlight-text">
                                          "{request.reason}"
                                        </div>
                                      </div>

                                      <div className="modal-section-title">
                                        <span>❌</span> Motivo del Rechazo
                                      </div>
                                      <div className="modal-highlight-box error">
                                        <div className="modal-highlight-text">
                                          "{request.rejectionReason || 'No especificado'}"
                                        </div>
                                      </div>

                                      <div className="modal-divider"></div>

                                      <div className="modal-info-section">
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">👨‍💼</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Rechazada por</div>
                                            <div className="modal-info-value">{request.rejectedBy}</div>
                                          </div>
                                        </div>
                                        <div className="modal-info-row">
                                          <span className="modal-info-icon">🕐</span>
                                          <div className="modal-info-content">
                                            <div className="modal-info-label">Fecha de rechazo</div>
                                            <div className="modal-info-value">{rejectionDate}</div>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="modal-highlight-box">
                                        <div className="modal-highlight-text">
                                          💡 Sugerencia: Puede crear una nueva solicitud considerando las observaciones indicadas.
                                        </div>
                                      </div>
                                    </div>
                                  ),
                                  actions: null
                                });
                              }}
                              title="Ver motivo del rechazo"
                            >
                              ℹ️
                            </button>
                          )}

                          {/* Mensaje para canceladas */}
                          {request.status === 'cancelled' && (
                            <span className="status-text">Cancelada por el empleado</span>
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
      </div>

      <VacationRequestDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setEditingRequest(null);
        }}
        onSubmit={editingRequest ? handleUpdateRequest : handleNewRequest}
        user={user}
        editingRequest={editingRequest}
      />

      <VacationApprovalDocument
        isOpen={isDocumentOpen}
        onClose={() => setIsDocumentOpen(false)}
        request={selectedRequest}
      />

      {/* Modal de confirmación */}
      <Modal
        isOpen={confirmState.isOpen}
        onClose={() => setConfirmState({ isOpen: false, type: 'question', title: '', content: null, onConfirm: null })}
        title={confirmState.title}
        type={confirmState.type}
        actions={
          <>
            <button
              className="btn-cancel"
              onClick={() => setConfirmState({ isOpen: false, type: 'question', title: '', content: null, onConfirm: null })}
            >
              ✕ Cancelar
            </button>
            <button
              className={`btn-confirm ${confirmState.type === 'warning' ? 'btn-danger' : 'btn-success'}`}
              onClick={confirmState.onConfirm}
            >
              ✓ Confirmar
            </button>
          </>
        }
      >
        {confirmState.content}
      </Modal>

      {/* Modal de rechazo con input */}
      <Modal
        isOpen={rejectState.isOpen}
        onClose={() => setRejectState({ isOpen: false, request: null, reason: '' })}
        title="Rechazar Solicitud de Vacaciones"
        type="warning"
        actions={
          <>
            <button
              className="btn-cancel"
              onClick={() => setRejectState({ isOpen: false, request: null, reason: '' })}
            >
              ✕ Cancelar
            </button>
            <button
              className="btn-confirm btn-danger"
              onClick={confirmReject}
              disabled={!rejectState.reason.trim()}
            >
              ✗ Rechazar Solicitud
            </button>
          </>
        }
      >
        {rejectState.request && (
          <div>
            <div className="modal-info-section">
              <div className="modal-info-row">
                <span className="modal-info-icon">👤</span>
                <div className="modal-info-content">
                  <div className="modal-info-label">Empleado</div>
                  <div className="modal-info-value">{rejectState.request.employeeName}</div>
                </div>
              </div>
              <div className="modal-info-row">
                <span className="modal-info-icon">📅</span>
                <div className="modal-info-content">
                  <div className="modal-info-label">Período</div>
                  <div className="modal-info-value">
                    {formatDate(rejectState.request.startDate)} - {formatDate(rejectState.request.endDate)}
                  </div>
                </div>
              </div>
              <div className="modal-info-row">
                <span className="modal-info-icon">⏰</span>
                <div className="modal-info-content">
                  <div className="modal-info-label">Días solicitados</div>
                  <div className="modal-info-value">{rejectState.request.days} días</div>
                </div>
              </div>
            </div>

            <div className="modal-divider"></div>

            <div className="modal-input-group">
              <label className="modal-input-label">
                <span style={{ marginRight: '8px' }}>📝</span>
                Motivo del Rechazo *
              </label>
              <textarea
                className="modal-textarea"
                placeholder="Indique el motivo detallado del rechazo. Esta información será visible para el empleado..."
                value={rejectState.reason}
                onChange={(e) => setRejectState({ ...rejectState, reason: e.target.value })}
                maxLength={500}
              />
              <div className="modal-char-count">
                {rejectState.reason.length}/500 caracteres
              </div>
            </div>

            <div className="modal-highlight-box error">
              <div className="modal-highlight-text">
                ⚠️ El empleado recibirá esta información y podrá ajustar su solicitud según las observaciones indicadas.
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal informativo */}
      <Modal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, type: 'info', title: '', content: null, actions: null })}
        title={modalState.title}
        type={modalState.type}
        actions={modalState.actions}
      >
        {modalState.content}
      </Modal>
    </div>
  );
};

export default Dashboard;

