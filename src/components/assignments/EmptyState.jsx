import React from 'react';

const EmptyState = ({ filter }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        {filter === 'pending' && '📋'}
        {filter === 'completed' && '✅'}
        {filter === 'all' && '📄'}
      </div>
      <h3>
        {filter === 'pending' && 'لا توجد واجبات قيد الإنجاز'}
        {filter === 'completed' && 'لا توجد واجبات منجزة'}
        {filter === 'all' && 'لا توجد واجبات'}
      </h3>
      <p>
        {filter === 'pending' && 'جميع الواجبات مكتملة!'}
        {filter === 'completed' && 'لم يتم إنجاز أي واجب بعد'}
        {filter === 'all' && 'لم يتم إضافة أي واجبات بعد'}
      </p>
    </div>
  );
};

export default EmptyState;