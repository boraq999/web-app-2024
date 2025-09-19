import React from 'react';

const AssignmentCard = ({ assignment, onToggleComplete, onOpenModal }) => {
  const getSubjectEmoji = (subject) => {
    switch(subject) {
      case 'الرياضيات': return '🔢';
      case 'اللغة العربية': return '📚';
      case 'الكيمياء': return '🧪';
      case 'التاريخ': return '🏛️';
      case 'الفيزياء': return '⚙️';
      default: return '📝';
    }
  };

  return (
    <div className={`assignment-card ${assignment.status}`} onClick={() => onOpenModal(assignment)}>
      <div className="assignment-icon">
        {getSubjectEmoji(assignment.subject)}
      </div>
      <div className="assignment-content">
        <h4 className="assignment-title">{assignment.title}</h4>
        <p className="assignment-subject">{assignment.subject}</p>
        <div className="assignment-meta">
          <span className={assignment.status === 'completed' ? 'due-date completed-date' : 'due-date'}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
            </svg>
            {assignment.status === 'completed' ? 'مكتمل' : assignment.dueDate}
          </span>
          <span className={`assignment-priority ${assignment.priority}`}>
            {assignment.priority === 'high' && 'عاجل'}
            {assignment.priority === 'medium' && 'متوسط'}
            {assignment.priority === 'low' && 'منخفض'}
            {assignment.priority === 'completed' && 'منجز'}
          </span>
        </div>
      </div>
      <div className="assignment-actions">
        {assignment.status === 'pending' ? (
          <button 
            className="action-btn complete"
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(assignment.id);
            }}
            title="تمييز كمنجز"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </button>
        ) : (
          <button 
            className="action-btn cancel"
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(assignment.id);
            }}
            title="إلغاء علامة الإنجاز"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default AssignmentCard;