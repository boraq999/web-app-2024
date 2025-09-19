import React from 'react';

const AnnouncementsCard = () => {
  const announcements = [
    { 
      title: 'تغيير موعد محاضرة الفيزياء', 
      content: 'تم تأجيل محاضرة الفيزياء إلى يوم الأربعاء',
      time: 'منذ ساعتين',
      priority: 'high'
    },
    { 
      title: 'فتح التسجيل للأنشطة', 
      content: 'بدء التسجيل في الأنشطة اللاصفية للفصل الجديد',
      time: 'أمس',
      priority: 'normal'
    }
  ];

  return (
    <div className="dashboard-card featured-card">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '16px'
      }}>
        <div style={{
          fontSize: '24px'
        }}>📢</div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#2E3A59',
          margin: 0
        }}>الإعلانات المهمة</h3>
      </div>
      
      {announcements.map((announcement, index) => (
        <div key={index} style={{
          padding: '12px 0',
          borderBottom: index < 1 ? '1px solid #F0F4F8' : 'none'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            marginBottom: '4px'
          }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: announcement.priority === 'high' ? '#FF6B4A' : '#4ECDC4',
              marginTop: '6px',
              flexShrink: 0
            }}></div>
            <h4 style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#2E3A59',
              margin: 0
            }}>{announcement.title}</h4>
          </div>
          <p style={{
            fontSize: '12px',
            color: '#8F9BB3',
            margin: '0 0 4px 14px'
          }}>{announcement.content}</p>
          <span style={{
            fontSize: '10px',
            color: '#8F9BB3',
            marginLeft: '14px'
          }}>{announcement.time}</span>
        </div>
      ))}
    </div>
  );
};

export default AnnouncementsCard;