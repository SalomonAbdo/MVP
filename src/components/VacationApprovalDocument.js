import React from 'react';
import '../styles/VacationApprovalDocument.css';

const VacationApprovalDocument = ({ isOpen, onClose, request }) => {
  if (!isOpen || !request) return null;

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="document-overlay" onClick={onClose}>
      <div className="document-content" onClick={(e) => e.stopPropagation()}>
        <div className="document-actions no-print">
          <button onClick={handlePrint} className="btn-print">
            🖨️ Imprimir
          </button>
          <button onClick={onClose} className="btn-close">
            ✕ Cerrar
          </button>
        </div>

        <div className="official-document">
          {/* Encabezado */}
          <div className="document-header">
            <div className="company-logo">
              <div className="logo-placeholder">EMPRESA S.A.</div>
            </div>
            <div className="document-title">
              <h1>AUTORIZACIÓN DE VACACIONES</h1>
              <p className="document-number">N° {String(request.id).padStart(6, '0')}</p>
            </div>
            <div className="document-date">
              <p>{getCurrentDate()}</p>
            </div>
          </div>

          {/* Línea divisoria */}
          <div className="divider"></div>

          {/* Contenido del documento */}
          <div className="document-body">
            <div className="department-section">
              <h3>GERENCIA DE RECURSOS HUMANOS</h3>
              <p className="department-subtitle">Departamento de Administración de Personal</p>
            </div>

            <div className="approval-text">
              <p className="formal-greeting">Por medio de la presente, se hace constar que:</p>

              <div className="employee-details">
                <table className="details-table">
                  <tbody>
                    <tr>
                      <td className="label">Empleado:</td>
                      <td className="value"><strong>{request.employeeName}</strong></td>
                    </tr>
                    <tr>
                      <td className="label">Departamento:</td>
                      <td className="value">{request.department || 'Operaciones'}</td>
                    </tr>
                    <tr>
                      <td className="label">Puesto:</td>
                      <td className="value">{request.position || 'Colaborador'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="approval-declaration">
                <p className="declaration-text">
                  Se ha <strong>APROBADO</strong> la solicitud de vacaciones correspondiente al período:
                </p>

                <div className="vacation-details">
                  <div className="detail-box">
                    <span className="detail-label">Fecha de Inicio:</span>
                    <span className="detail-value">{formatDate(request.startDate)}</span>
                  </div>
                  <div className="detail-box">
                    <span className="detail-label">Fecha de Finalización:</span>
                    <span className="detail-value">{formatDate(request.endDate)}</span>
                  </div>
                  <div className="detail-box highlight">
                    <span className="detail-label">Total de Días Hábiles:</span>
                    <span className="detail-value"><strong>{request.days} días</strong></span>
                  </div>
                </div>

                <div className="reason-section">
                  <p className="reason-label">Motivo de la solicitud:</p>
                  <p className="reason-text">{request.reason}</p>
                </div>

                <div className="legal-text">
                  <p>
                    El colaborador deberá reintegrarse a sus labores el día hábil siguiente
                    a la fecha de finalización indicada. Durante el período de vacaciones,
                    el empleado gozará de todos los derechos establecidos en la legislación
                    laboral vigente y las políticas internas de la empresa.
                  </p>
                </div>
              </div>
            </div>

            {/* Sección de firmas */}
            <div className="signatures-section">
              <div className="signature-block">
                <div className="signature-line"></div>
                <p className="signature-name">Lic. María González</p>
                <p className="signature-title">Gerente de Recursos Humanos</p>
                <p className="signature-department">RRHH</p>
              </div>

              <div className="signature-block">
                <div className="signature-line"></div>
                <p className="signature-name">Ing. Roberto Sánchez</p>
                <p className="signature-title">Jefe de Operaciones</p>
                <p className="signature-department">Jefatura Departamental</p>
              </div>

              <div className="signature-block">
                <div className="signature-line"></div>
                <p className="signature-name">Lic. Patricia Ramírez</p>
                <p className="signature-title">Directora General</p>
                <p className="signature-department">Dirección Ejecutiva</p>
              </div>
            </div>

            {/* Pie de página */}
            <div className="document-footer">
              <div className="footer-line"></div>
              <p className="footer-text">
                Este documento es válido como constancia de autorización de vacaciones.
                Cualquier modificación deberá ser notificada con 48 horas de anticipación.
              </p>
              <p className="footer-contact">
                Gerencia de Recursos Humanos | Tel: (555) 123-4567 | Email: rrhh@empresa.com
              </p>
              <p className="footer-address">
                Av. Principal #123, Ciudad, País | www.empresa.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VacationApprovalDocument;

