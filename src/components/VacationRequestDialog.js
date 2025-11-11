import React, { useState } from 'react';
import '../styles/VacationRequestDialog.css';

const VacationRequestDialog = ({ isOpen, onClose, onSubmit, user }) => {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    type: 'vacaciones',
    comments: ''
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diff = end.getTime() - start.getTime();
      const days = Math.ceil(diff / (1000 * 3600 * 24)) + 1;
      return days;
    }
    return 0;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.startDate || !formData.endDate) {
      newErrors.dates = 'Debes seleccionar un rango de fechas';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'El motivo es obligatorio';
    }

    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.dates = 'La fecha de inicio debe ser anterior a la fecha de fin';
    }

    const today = new Date().toISOString().split('T')[0];
    if (formData.startDate && formData.startDate < today) {
      newErrors.dates = 'La fecha de inicio no puede ser anterior a hoy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const newRequest = {
        id: Date.now(),
        employeeId: user.id,
        employeeName: user.name,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        days: calculateDays(),
        reason: formData.reason,
        type: formData.type,
        comments: formData.comments,
        status: 'pending',
        requestDate: new Date().toISOString()
      };

      onSubmit(newRequest);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      startDate: '',
      endDate: '',
      reason: '',
      type: 'vacaciones',
      comments: ''
    });
    setErrors({});
    onClose();
  };


  return (
    <div className="dialog-overlay" onClick={handleClose}>
      <div className="dialog-container" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Nueva Solicitud de Vacaciones</h2>
          <button className="close-button" onClick={handleClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="dialog-form">
          <div className="form-section">
            <label className="form-label">
              Tipo de Solicitud <span className="required">*</span>
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="form-select"
            >
              <option value="vacaciones">Vacaciones</option>
              <option value="permiso">Permiso Personal</option>
              <option value="enfermedad">Licencia por Enfermedad</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="form-section">
            <label className="form-label">
              Fecha de Inicio <span className="required">*</span>
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="form-input"
            />
          </div>

          <div className="form-section">
            <label className="form-label">
              Fecha de Fin <span className="required">*</span>
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              min={formData.startDate || new Date().toISOString().split('T')[0]}
              className="form-input"
            />
            {errors.dates && <span className="error-text">{errors.dates}</span>}
          </div>

          {formData.startDate && formData.endDate && (
            <div className="days-info">
              <span className="days-badge">
                {calculateDays()} {calculateDays() === 1 ? 'día' : 'días'} solicitados
              </span>
            </div>
          )}

          <div className="form-section">
            <label className="form-label">
              Motivo <span className="required">*</span>
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Describe el motivo de tu solicitud..."
              className="form-textarea"
              rows="3"
            />
            {errors.reason && <span className="error-text">{errors.reason}</span>}
          </div>

          <div className="form-section">
            <label className="form-label">
              Comentarios Adicionales (Opcional)
            </label>
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Agrega cualquier comentario adicional..."
              className="form-textarea"
              rows="2"
            />
          </div>

          <div className="dialog-footer">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-submit">
              Enviar Solicitud
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VacationRequestDialog;

