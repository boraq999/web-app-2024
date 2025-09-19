import React from 'react';

const StatsCard = () => {
  return (
    <div className="dashboard-card stats-card">
      <h3 style={{
        fontSize: '18px',
        fontWeight: '600',
        color: '#2E3A59',
        margin: '0 0 16px 0'
      }}>الإحصائيات الأسبوعية</h3>
      <div style={{
        display: 'flex',
        alignItems: 'end',
        gap: '8px',
        height: '60px',
        marginBottom: '12px'
      }}>
        {[40, 60, 35, 80, 45, 70, 55].map((height, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#FF8A65',
              width: '24px',
              height: `${height}%`,
              borderRadius: '4px',
              flex: 1
            }}
          />
        ))}
      </div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{
          fontSize: '24px',
          fontWeight: '700',
          color: '#2E3A59'
        }}>5.2 ساعة</span>
        <span style={{
          fontSize: '12px',
          color: '#2E7D32',
          backgroundColor: '#E8F5E8',
          padding: '4px 8px',
          borderRadius: '8px',
          fontWeight: '500'
        }}>+12%</span>
      </div>
    </div>
  );
};

export default StatsCard;