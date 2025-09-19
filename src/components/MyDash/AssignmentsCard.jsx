import React from 'react';

const AssignmentsCard = () => {
  const assignments = [
    { subject: 'الرياضيات', title: 'حل المسائل 1-15', due: 'غداً', urgent: true },
    { subject: 'الفيزياء', title: 'تقرير التجربة', due: '3 أيام', urgent: false },
    { subject: 'الكيمياء', title: 'أسئلة الفصل الثاني', due: 'أسبوع', urgent: false }
  ];

  return (
    <div className="dashboard-card">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '16px'
      }}>
        <div style={{
          fontSize: '24px'
        }}>📝</div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#2E3A59',
          margin: 0
        }}>الواجبات المطلوبة</h3>
      </div>
      
      {assignments.map((assignment, index) => (
        <div key={index} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 0',
          borderBottom: index < 2 ? '1px solid #F0F4F8' : 'none'
        }}>
          <div>
            <h4 style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#2E3A59',
              margin: '0 0 4px 0'
            }}>{assignment.title}</h4>
            <p style={{
              fontSize: '12px',
              color: '#8F9BB3',
              margin: 0
            }}>{assignment.subject}</p>
          </div>
          <span style={{
            fontSize: '12px',
            color: assignment.urgent ? '#F57C00' : '#2E7D32',
            backgroundColor: assignment.urgent ? '#FFF3E0' : '#E8F5E8',
            padding: '4px 8px',
            borderRadius: '8px',
            fontWeight: '500'
          }}>
            {assignment.due}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AssignmentsCard;