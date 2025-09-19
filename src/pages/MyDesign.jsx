import React, { useState, useEffect } from 'react';
import './MyDesign.css';
import { Header, CategoriesSection, AssignmentsSection, ProgressSection } from '../components/MyDesign';

const MyDesign = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { id: 1, name: 'الرياضيات', icon: '📐', color: '#2196F3', bgColor: '#E3F2FD' },
    { id: 2, name: 'العلوم', icon: '🔬', color: '#4CAF50', bgColor: '#E8F5E8' },
    { id: 3, name: 'اللغة العربية', icon: '📚', color: '#FF8C42', bgColor: '#FFF3E0' },
    { id: 4, name: 'اللغة الإنجليزية', icon: '🌍', color: '#9C27B0', bgColor: '#F3E5F5' },
    { id: 5, name: 'التاريخ', icon: '🏛️', color: '#FF6B6B', bgColor: '#FFE5E5' },
    { id: 6, name: 'الجغرافيا', icon: '🗺️', color: '#00BCD4', bgColor: '#E0F2F1' },
    { id: 7, name: 'الفيزياء', icon: '⚛️', color: '#FFC107', bgColor: '#FFF8E1' },
    { id: 8, name: 'الكيمياء', icon: '🧪', color: '#8BC34A', bgColor: '#F1F8E9' }
  ];



  return (
    <div className="">
      <Header currentTime={currentTime} />

      <main className="main-content">
        <CategoriesSection categories={categories} />
        <AssignmentsSection />
        <ProgressSection />
      </main>
    </div>
  );
};

export default MyDesign;
