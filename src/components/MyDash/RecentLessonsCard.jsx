import React from 'react';

const RecentLessonsCard = () => {
  const lessons = [
    { title: 'مقدمة في الرياضيات', duration: '15 دقيقة', progress: 80 },
    { title: 'قواعد اللغة العربية', duration: '20 دقيقة', progress: 45 },
    { title: 'أساسيات الفيزياء', duration: '25 دقيقة', progress: 60 }
  ];

  return (
    <div className="dashboard-card wide-card">
      <h3 style={{
        fontSize: '18px',
        fontWeight: '600',
        color: '#2E3A59',
        margin: '0 0 16px 0'
      }}>الدروس الأخيرة</h3>
      
      {lessons.map((lesson, index) => (
        <div key={index} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '12px 0',
          borderBottom: index < 2 ? '1px solid #F0F4F8' : 'none'
        }}>
          <button style={{
            backgroundColor: '#FF6B4A',
            border: 'none',
            borderRadius: '50%',
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(255, 107, 74, 0.3)'
          }}>
            <span style={{ color: '#FFFFFF', fontSize: '16px' }}>▶</span>
          </button>
          <div style={{ flex: 1 }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#2E3A59',
              margin: '0 0 4px 0'
            }}>{lesson.title}</h4>
            <p style={{
              fontSize: '12px',
              color: '#8F9BB3',
              margin: 0
            }}>{lesson.duration}</p>
          </div>
          <div style={{
            fontSize: '12px',
            color: '#8F9BB3'
          }}>
            {lesson.progress}%
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentLessonsCard;