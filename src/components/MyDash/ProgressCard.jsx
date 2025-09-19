import React from 'react';

const ProgressCard = () => {
  return (
    <div className="dashboard-card progress-card" style={{
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    }}>
      <div style={{
        position: 'relative',
        width: '70px',
        height: '70px'
      }}>
        <svg width="70" height="70" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="35"
            cy="35"
            r="30"
            fill="none"
            stroke="#F0F4F8"
            strokeWidth="6"
          />
          <circle
            cx="35"
            cy="35"
            r="30"
            fill="none"
            stroke="#FF6B4A"
            strokeWidth="6"
            strokeDasharray={`${(65 / 100) * 188.4} 188.4`}
            strokeLinecap="round"
          />
        </svg>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '16px',
          fontWeight: '700',
          color: '#2E3A59'
        }}>65%</div>
      </div>
      <div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#2E3A59',
          margin: '0 0 4px 0'
        }}>تقدم التعلم</h3>
        <p style={{
          fontSize: '14px',
          color: '#8F9BB3',
          margin: 0
        }}>مكتمل من المنهج</p>
      </div>
    </div>
  );
};

export default ProgressCard;