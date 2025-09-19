import React from 'react';

const CategoriesSection = ({ categories }) => {
  return (
    <section className="categories-section">
      <div className="section-header">
        <h2 className="section-title">المواد</h2>
        <button className="view-all-btn">
          View All
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
          </svg>
        </button>
      </div>
      <div className="categories-scroll">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div 
              className="category-icon"
              style={{ backgroundColor: category.bgColor }}
            >
              <span style={{ color: category.color }}>{category.icon}</span>
            </div>
            <span className="category-label">{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;