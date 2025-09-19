import React from 'react';

const DashboardHeader = () => {
  return (
    <div className="dashboard-header">
      <h1 className="dashboard-title">الرئيسية</h1>
      <div className="header-actions">
        <button className="header-button">🔍</button>
        <button className="header-button">☰</button>
      </div>
    </div>
  );
};

export default DashboardHeader;