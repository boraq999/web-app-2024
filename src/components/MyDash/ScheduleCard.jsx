import React from 'react';

const ScheduleCard = () => {
  const schedule = [
    { time: '8:00', subject: 'الرياضيات', room: 'قاعة 101', type: 'محاضرة' },
    { time: '10:00', subject: 'الفيزياء', room: 'مختبر A', type: 'عملي' },
    { time: '12:00', subject: 'الكيمياء', room: 'قاعة 205', type: 'محاضرة' }
  ];

  return (
    <div className="dashboard-card schedule-card" style={{
      background: 'linear-gradient(135deg, #4ECDC4 0%, #81C784 100%)',
      color: '#FFFFFF'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '16px'
      }}>
        <div style={{
          fontSize: '24px'
        }}>📅</div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          margin: 0
        }}>جدول الغد</h3>
      </div>
      
      {schedule.map((class_, index) => (
        <div key={index} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '8px 0',
          borderBottom: index < 2 ? '1px solid rgba(255, 255, 255, 0.2)' : 'none'
        }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '8px',
            padding: '8px 12px',
            minWidth: '60px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '14px',
              fontWeight: '600'
            }}>{class_.time}</div>
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{
              fontSize: '14px',
              fontWeight: '600',
              margin: '0 0 2px 0'
            }}>{class_.subject}</h4>
            <p style={{
              fontSize: '12px',
              opacity: 0.8,
              margin: 0
            }}>{class_.room} • {class_.type}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleCard;