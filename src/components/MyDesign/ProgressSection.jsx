import React from 'react';

const ProgressSection = () => {
  return (
    <section className="progress-section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="title-icon">📊</span>
          نظرة عامة على التقدم
        </h2>
      </div>
      <div className="progress-cards">
        <div className="progress-card">
          <div className="progress-header">
            <h4>الواجبات المكتملة</h4>
            <span className="progress-percentage">75%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '75%' }}></div>
          </div>
          <p className="progress-detail">12 من 16 واجب</p>
        </div>
        
        <div className="progress-card">
          <div className="progress-header">
            <h4>الحضور</h4>
            <span className="progress-percentage">92%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill attendance" style={{ width: '92%' }}></div>
          </div>
          <p className="progress-detail">23 من 25 يوم</p>
        </div>
        
        <div className="progress-card">
          <div className="progress-header">
            <h4>المشاركة</h4>
            <span className="progress-percentage">88%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill participation" style={{ width: '88%' }}></div>
          </div>
          <p className="progress-detail">ممتاز</p>
        </div>
      </div>
    </section>
  );
};

export default ProgressSection;