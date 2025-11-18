import React, { useState, useEffect } from 'react';
import '../styles/VacationRequestDialog.css';

const VacationRequestDialog = ({ isOpen, onClose, onSubmit, user, editingRequest }) => {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    vacationType: ''
  });

  // Cargar datos cuando se está editando
  useEffect(() => {
    if (editingRequest) {
      setFormData({
        startDate: editingRequest.startDate,
        endDate: editingRequest.endDate,
        reason: editingRequest.reason,
        vacationType: editingRequest.vacationType
      });
    } else {
      setFormData({
        startDate: '',
        endDate: '',
        reason: '',
        vacationType: ''
      });
    }
  }, [editingRequest]);

  const vacationTypes = [
    { label: 'Vacaciones Anuales', value: 'Vacaciones Anuales' },
    { label: 'Vacaciones por Antigüedad', value: 'Vacaciones por Antigüedad' },
    { label: 'Días Personales', value: 'Días Personales' },
    { label: 'Compensación de Horas Extras', value: 'Compensación de Horas Extras' },
    { label: 'Otro', value: 'Otro' }
  ];

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.startDate || !formData.endDate || !formData.reason || !formData.vacationType) {
      alert('Por favor complete todos los campos');
      return;
    }

    if (editingRequest) {
      // Actualizar solicitud existente
      const updatedRequest = {
        ...editingRequest,
        startDate: formData.startDate,
        endDate: formData.endDate,
        days: calculateDays(),
        reason: formData.reason,
        vacationType: formData.vacationType
      };
      onSubmit(updatedRequest);
    } else {
      // Crear nueva solicitud
      const newRequest = {
        id: Date.now(),
        employeeName: user.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        days: calculateDays(),
        status: 'pending',
        reason: formData.reason,
        vacationType: formData.vacationType
      };
      onSubmit(newRequest);
    }

    setFormData({ startDate: '', endDate: '', reason: '', vacationType: '' });
    onClose();
  };

  const handleClose = () => {
    setFormData({ startDate: '', endDate: '', reason: '', vacationType: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={handleClose}>
      <div className="dialog-container" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <div className="header-content">
            <div className="header-icon">📅</div>
            <h2>{editingRequest ? 'Modificar Solicitud de Vacaciones' : 'Nueva Solicitud de Vacaciones'}</h2>
          </div>
          <button className="close-button" onClick={handleClose}>✕</button>
        </div>

        <div className="dialog-body">
          {editingRequest && (
            <div className="info-banner info-edit">
              <div className="info-icon">✎</div>
              <div className="info-text">
                <strong>Editando solicitud</strong> - Puede modificar los campos y guardar los cambios
              </div>
            </div>
          )}

          <div className="info-banner">
            <div className="info-icon">👤</div>
            <div className="info-text">
              <strong>Solicitante:</strong> {user.name}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="vacationType">
                <span className="label-icon">🏷️</span>
                Tipo de Vacaciones
              </label>
              <select
                id="vacationType"
                value={formData.vacationType}
                onChange={(e) => setFormData({ ...formData, vacationType: e.target.value })}
                required
                className="form-select"
              >
                <option value="">Seleccione el tipo de vacaciones</option>
                {vacationTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate">
                  <span className="label-icon">📆</span>
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  id="startDate"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate">
                  <span className="label-icon">📆</span>
                  Fecha de Fin
                </label>
                <input
                  type="date"
                  id="endDate"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  disabled={!formData.startDate}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {calculateDays() > 0 && (
              <div className="days-display">
                <div className="days-icon">⏰</div>
                <div className="days-content">
                  <span className="days-label">Total de días solicitados:</span>
                  <span className="days-number">{calculateDays()} días</span>
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="reason">
                <span className="label-icon">📝</span>
                Motivo de la Solicitud
              </label>
              <textarea
                id="reason"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows="5"
                placeholder="Describa el motivo de su solicitud de vacaciones..."
                required
                maxLength="500"
                className="form-textarea"
              />
              <small className="char-count">
                {formData.reason.length}/500 caracteres
              </small>
            </div>

            <div className="dialog-footer">
              <button type="button" onClick={handleClose} className="btn-secondary">
                ✕ Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={!formData.startDate || !formData.endDate || !formData.reason || !formData.vacationType}
              >
                {editingRequest ? '✓ Guardar Cambios' : '✓ Enviar Solicitud'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VacationRequestDialog;

