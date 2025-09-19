import React from 'react';



const Header = ({ currentTime }) => {
  return (
    <header className="app-header relative overflow-hidden">
      <div className="header-background">
      </div>
      <div className="header-content relative z-10">
        <div className="header-main">
          {/* الجزء الأيمن - البيانات الحالية */}
          <div className="header-right">
            <div className="location-section">
              <div className="location-indicator">
                <div className="location-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div className="location-text">
                  <span className="location-label">السكن </span>
                  <span className="location-address">طرابلس-تاجوراء</span>
                </div>
              </div>
            </div>
            
            <div className="student-info-card">
              <div className="student-avatar">
                <div className="avatar-ring">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="Student" />
                </div>
                <div className="status-indicator"></div>
              </div>
              
              <div className="student-details">
                <h1 className="student-name">همام مختار العالم</h1>
                <div className="student-meta">
                  <span className="grade-info">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
                    </svg>
                    الصف السابع / ب
                  </span>
                  <span className="school-year">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                    </svg>
                    العام الدراسي 2024-2025
                  </span>
                </div>
                
                <div className="achievement-badges">
                  <div className="badge badge-gold">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                    متفوق
                  </div>
                  <div className="badge badge-blue">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    نشيط
                  </div>
                </div>
              </div>
            </div>
            
            <div className="quick-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-value">85%</span>
                  <span className="stat-label">المعدل العام</span>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-value">12</span>
                  <span className="stat-label">المهام المكتملة</span>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="stat-info">
                  <span className="stat-value">3</span>
                  <span className="stat-label">مهام اليوم</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* الجزء الأيسر - جدول الغد */}
          <div className="header-left">
            <div className="tomorrow-schedule">
              <div className="schedule-header">
                <h3>جدول الغد</h3>
                <span className="schedule-date">الأحد، 15 ديسمبر</span>
              </div>
              
              <div className="schedule-table">
                <div className="schedule-row">
                  <span className="time">08:00</span>
                  <span className="subject">الرياضيات</span>
                </div>
                <div className="schedule-row">
                  <span className="time">09:00</span>
                  <span className="subject">العلوم</span>
                </div>
                <div className="schedule-row">
                  <span className="time">10:00</span>
                  <span className="subject">اللغة العربية</span>
                </div>
                <div className="schedule-row">
                  <span className="time">11:00</span>
                  <span className="subject">التاريخ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;