import React from 'react';

const FilterTabs = ({ filter, setFilter, assignments }) => {
  return (
    <div className="filter-tabs">
      <button 
        className={filter === 'all' ? 'active' : ''}
        onClick={() => setFilter('all')}
      >
        جميع الواجبات
        <span className="tab-count">{assignments.length}</span>
      </button>
      <button 
        className={filter === 'pending' ? 'active' : ''}
        onClick={() => setFilter('pending')}
      >
        قيد الإنجاز
        <span className="tab-count">{assignments.filter(a => a.status === 'pending').length}</span>
      </button>
      <button 
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => setFilter('completed')}
      >
        مُنجزة
        <span className="tab-count">{assignments.filter(a => a.status === 'completed').length}</span>
      </button>
    </div>
  );
};

export default FilterTabs;