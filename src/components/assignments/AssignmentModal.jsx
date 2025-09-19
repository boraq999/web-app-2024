import React from 'react';

const AssignmentModal = ({ assignment, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{assignment.title}</h2>
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="assignment-info">
            <div className="info-item">
              <span className="info-label">المادة:</span>
              <span className="info-value">{assignment.subject}</span>
            </div>
            <div className="info-item">
              <span className="info-label">موعد التسليم:</span>
              <span className="info-value">{assignment.dueDate}</span>
            </div>
          </div>
          
          <div className="assignment-description">
            <h3>وصف الواجب</h3>
            <p>{assignment.description}</p>
          </div>
          
          <div className="assignment-requirements">
            <h3>المتطلبات</h3>
            <div className="requirements-list">
              {assignment.requirements.map((req, index) => (
                <div key={index} className={`requirement-item ${req.type}`}>
                  {req.type === 'text' && (
                    <div className="text-requirement">
                      <span className="req-icon">📝</span>
                      <span>{req.content}</span>
                    </div>
                  )}
                  {req.type === 'image' && (
                    <div className="image-requirement">
                      <span className="req-icon">🖼️</span>
                      <div className="image-content">
                        <span>{req.content}</span>
                        <img src={req.url} alt={req.content} className="requirement-image" />
                      </div>
                    </div>
                  )}
                  {req.type === 'file' && (
                    <div className="file-requirement">
                      <span className="req-icon">📎</span>
                      <a href={req.url} className="file-link">{req.content}</a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentModal;