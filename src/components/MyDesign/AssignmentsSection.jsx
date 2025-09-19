import React from 'react';

const AssignmentsSection = () => {
  return (
    <section className="assignments-section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="title-icon">📝</span>
          الواجبات اليومية
        </h2>
        <button className="view-all-btn">
          عرض الكل
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
          </svg>
        </button>
      </div>
      <div className="assignments-list">
        <div className="assignment-card pending">
          <div className="assignment-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
            </svg>
          </div>
          <div className="assignment-content">
            <h4 className="assignment-title">حل تمارين الرياضيات</h4>
            <p className="assignment-subject">الرياضيات</p>
            <div className="assignment-meta">
              <span className="due-date">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
                غداً
              </span>
              <span className="assignment-priority high">عاجل</span>
            </div>
          </div>
          <div className="assignment-actions">
            <button className="action-btn complete">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="assignment-card pending">
          <div className="assignment-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
            </svg>
          </div>
          <div className="assignment-content">
            <h4 className="assignment-title">قراءة النص الأدبي</h4>
            <p className="assignment-subject">اللغة العربية</p>
            <div className="assignment-meta">
              <span className="due-date">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
                بعد غد
              </span>
              <span className="assignment-priority medium">متوسط</span>
            </div>
          </div>
          <div className="assignment-actions">
            <button className="action-btn complete">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="assignment-card completed">
          <div className="assignment-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <div className="assignment-content">
            <h4 className="assignment-title">تجربة الكيمياء</h4>
            <p className="assignment-subject">الكيمياء</p>
            <div className="assignment-meta">
              <span className="due-date completed-date">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                مكتمل
              </span>
              <span className="assignment-priority completed">منجز</span>
            </div>
          </div>
          <div className="assignment-actions">
            <div className="completed-badge">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssignmentsSection;