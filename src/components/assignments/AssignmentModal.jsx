import React, { useEffect } from 'react';

const AssignmentModal = ({ assignment, onClose }) => {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content simple-modal" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header simple-header">
          <div className="modal-title-section">
            <div className="modal-title-with-icon">
              <div className="modal-title-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              </div>
              <div className="modal-title-content">
                <h2 className="modal-title">{assignment.title}</h2>
                <div className="modal-info">
                  <span className="subject-badge">{assignment.subject}</span>
                  <span className="due-date">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                    </svg>
                    {assignment.dueDate}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} title="إغلاق">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-body simple-body">
          <div className="description-section">
            <h3 className="section-title">شرح الواجب</h3>
            <p className="description-text">{assignment.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentModal;