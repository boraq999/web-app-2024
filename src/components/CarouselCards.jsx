
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import "./CarouselCards.css";
const subjectsData = [
  {
    id: 1,
    icon: "📐",
    subjectName: "الرياضيات",
    teacherName: "أ. محمد أحمد"
  },
  {
    id: 2,
    icon: "🧪",
    subjectName: "العلوم",
    teacherName: "أ. فاطمة علي"
  },
  {
    id: 3,
    icon: "📖",
    subjectName: "التربية الإسلامية",
    teacherName: "أ. عبدالله محمد"
  },
  {
    id: 4,
    icon: "📝",
    subjectName: "اللغة العربية",
    teacherName: "أ. نورا سالم"
  },
  {
    id: 5,
    icon: "🌍",
    subjectName: "الجغرافيا",
    teacherName: "أ. أحمد حسن"
  },
  {
    id: 6,
    icon: "⏰",
    subjectName: "التاريخ",
    teacherName: "أ. سارة إبراهيم"
  },
  {
    id: 7,
    icon: "🎨",
    subjectName: "التربية الفنية",
    teacherName: "أ. ليلى محمود"
  },
  {
    id: 8,
    icon: "⚽",
    subjectName: "التربية البدنية",
    teacherName: "أ. خالد يوسف"
  },
  {
    id: 9,
    icon: "🎵",
    subjectName: "التربية الموسيقية",
    teacherName: "أ. مريم أحمد"
  }
];
const SubjectCard = ({ subject }) => {
  return (
    <motion.div 
      className="subject-card"
      whileHover={{
        y: -8,
        transition: {
          type: "spring",
          stiffness: 300
        }
      }}
    >
      <div className="subject-card-content">
        <div className="subject-icon">
          {subject.icon}
        </div>
        <div className="subject-info">
          <h3 className="subject-name">{subject.subjectName}</h3>
          <p className="teacher-name">{subject.teacherName}</p>
        </div>
        <div className="subject-card-footer">
          <button className="enter-subject-btn">
            دخول المادة
          </button>
        </div>
      </div>
    </motion.div>
  );
};
export default function CarouselCards() {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const [dragConstraint, setDragConstraint] = useState(0);
  
  useEffect(() => {
    const calculateConstraints = () => {
      if (containerRef.current && trackRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const trackWidth = trackRef.current.scrollWidth;
        const constraint = Math.min(0, containerWidth - trackWidth - 32);
        setDragConstraint(constraint);
      }
    };
    
    // تأخير قصير للسماح للعناصر بالتحميل
    const timer = setTimeout(calculateConstraints, 100);
    
    window.addEventListener("resize", calculateConstraints);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateConstraints);
    };
  }, []);

  return (
    <div className="carousel-container">
      <div className="carousel-wrapper">
        <header className="carousel-header">
          <h1 className="carousel-title">
            المواد الدراسية
          </h1>
          <p className="carousel-subtitle">
            اسحب للتنقل بين المواد الدراسية المختلفة
          </p>
        </header>

        <motion.div 
          ref={containerRef} 
          className="carousel-track-container"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div 
            ref={trackRef} 
            className="carousel-track"
            drag="x" 
            dragConstraints={{
              right: 0,
              left: dragConstraint
            }} 
            dragElastic={0.2}
            dragMomentum={false}
          >
            {subjectsData.map(subject => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </motion.div>
        </motion.div>

        <div className="discover-more-section">
          <a href="#" className="discover-more-link">
            عرض جميع المواد
            <span className="discover-more-arrow">
              &larr;
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}