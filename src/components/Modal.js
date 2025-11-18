import React from 'react';
import '../styles/Modal.css';

const Modal = ({ isOpen, onClose, title, type = 'info', children, actions }) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
      case 'reject':
        return '✗';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      case 'question':
        return '❓';
      default:
        return 'ℹ️';
    }
  };

  const getTypeClass = () => {
    switch (type) {
      case 'success':
        return 'modal-success';
      case 'error':
      case 'reject':
        return 'modal-error';
      case 'warning':
        return 'modal-warning';
      case 'info':
        return 'modal-info';
      case 'question':
        return 'modal-question';
      default:
        return 'modal-info';
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-container ${getTypeClass()}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon">{getIcon()}</div>
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {children}
        </div>

        {actions && (
          <div className="modal-footer">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;

