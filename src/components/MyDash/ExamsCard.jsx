import React from 'react';

const ExamsCard = () => {
  return (
    <div className="dashboard-card" style={{
      background: 'linear-gradient(135deg, #9575CD 0%, #B39DDB 100%)',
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
        }}>📋</div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          margin: 0
        }}>الامتحانات القادمة</h3>
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <div>
          <h4 style={{
            fontSize: '16px',
            fontWeight: '600',
            margin: '0 0 4px 0'
          }}>امتحان الرياضيات</h4>
          <p style={{
            fontSize: '14px',
            opacity: 0.9,
            margin: 0
          }}>الجبر والهندسة</p>
        </div>
        <div style={{
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: '700'
          }}>5</div>
          <div style={{
            fontSize: '12px',
            opacity: 0.8
          }}>أيام</div>
        </div>
      </div>
    </div>
  );
};

export default ExamsCard;