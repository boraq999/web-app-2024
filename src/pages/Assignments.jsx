import React, { useState, useEffect } from 'react';
import './Assignments.css';
import AssignmentCard from '../components/assignments/AssignmentCard';
import AssignmentModal from '../components/assignments/AssignmentModal';

const Assignments = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'حل تمارين الرياضيات',
      subject: 'الرياضيات',
      dueDate: 'غداً',
      priority: 'high',
      status: 'pending',
      description: 'حل التمارين من صفحة 45 إلى 50 في كتاب الرياضيات',
      requirements: [
        { type: 'text', content: 'حل جميع المسائل الموجودة في الصفحات المحددة' },
        { type: 'text', content: 'كتابة الحلول بخط واضح ومرتب' },
        { type: 'file', content: 'كتاب الرياضيات - الفصل الثالث.pdf', url: '#' }
      ]
    },
    {
      id: 2,
      title: 'قراءة النص الأدبي',
      subject: 'اللغة العربية',
      dueDate: 'بعد غد',
      priority: 'medium',
      status: 'pending',
      description: 'قراءة وتحليل قصيدة المتنبي وكتابة تقرير عنها',
      requirements: [
        { type: 'text', content: 'قراءة القصيدة بتمعن وفهم معانيها' },
        { type: 'text', content: 'كتابة تحليل أدبي لا يقل عن 500 كلمة' },
        { type: 'image', content: 'صورة القصيدة', url: 'https://via.placeholder.com/400x300?text=قصيدة+المتنبي' }
      ]
    },
    {
      id: 3,
      title: 'تجربة الكيمياء',
      subject: 'الكيمياء',
      dueDate: 'أمس',
      priority: 'completed',
      status: 'completed',
      description: 'إجراء تجربة التفاعلات الكيميائية وكتابة التقرير',
      requirements: [
        { type: 'text', content: 'إجراء التجربة في المختبر' },
        { type: 'text', content: 'تسجيل النتائج والملاحظات' },
        { type: 'file', content: 'دليل التجارب المعملية.pdf', url: '#' }
      ]
    },
    {
      id: 4,
      title: 'بحث التاريخ',
      subject: 'التاريخ',
      dueDate: 'الأسبوع القادم',
      priority: 'low',
      status: 'pending',
      description: 'إعداد بحث شامل عن الحضارة الإسلامية في العصر العباسي',
      requirements: [
        { type: 'text', content: 'البحث يجب أن يكون من 10-15 صفحة' },
        { type: 'text', content: 'استخدام مصادر موثوقة ومتنوعة' },
        { type: 'image', content: 'خريطة الدولة العباسية', url: 'https://via.placeholder.com/400x300?text=خريطة+العباسيين' }
      ]
    },
    {
      id: 5,
      title: 'مشروع الفيزياء',
      subject: 'الفيزياء',
      dueDate: 'بعد 3 أيام',
      priority: 'medium',
      status: 'pending',
      description: 'إعداد تقرير عن قوانين نيوتن للحركة مع أمثلة عملية',
      requirements: [
        { type: 'text', content: 'شرح القوانين الثلاثة لنيوتن' },
        { type: 'text', content: 'تقديم 3 أمثلة عملية لكل قانون' },
        { type: 'file', content: 'مرجع قوانين الفيزياء.pdf', url: '#' }
      ]
    }
  ]);

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const toggleComplete = (id) => {
    setAssignments(assignments.map(assignment =>
      assignment.id === id
        ? { ...assignment, status: assignment.status === 'completed' ? 'pending' : 'completed' }
        : assignment
    ));
  };

  const openModal = (assignment) => {
    setSelectedAssignment(assignment);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAssignment(null);
  };

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);



  const pendingAssignments = assignments.filter(assignment => assignment.status === 'pending');
  const completedAssignments = assignments.filter(assignment => assignment.status === 'completed');

  return (
    <div className="assignments-page">
      <header className="app-header relative overflow-hidden">
        <div className="header-background"></div>
        <div className="header-content relative z-10">
          <div className="header-main">

            <div className="header-right">
              <div className="location-section">
                <div className="location-indicator">
                  <div className="location-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                    </svg>
                  </div>
                  <div className="location-text">
                    <span className="location-label">الواجبات</span>
                    <span className="location-address">المطلوبة</span>
                  </div>
                </div>
              </div>

              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{pendingAssignments.length}</span>
                    <span className="stat-label">واجبات مطلوبة</span>
                  </div>
                </div>

                <div className="stat-item">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{completedAssignments.length}</span>
                    <span className="stat-label">واجبات مكتملة</span>
                  </div>
                </div>

                <div className="stat-item">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{Math.round((completedAssignments.length / assignments.length) * 100) || 0}%</span>
                    <span className="stat-label">معدل الإنجاز</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
          <div className="header-main">
            <div className="header-left">
              <div className="tomorrow-schedule">
                <div className="schedule-header">
                  <h3> الواجبات المطلوبة</h3>
                  <span className="schedule-date">{pendingAssignments.length} واجب مكتمل</span>
                </div>

                <div className="schedule-table">
                  {pendingAssignments.length === 0 ? (
                    <div className="schedule-row" style={{ justifyContent: 'center', padding: '20px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>لا توجد واجبات مطلوبة</span>
                    </div>
                  ) : (
                    pendingAssignments.slice(0, 4).map(assignment => (
                      <div key={assignment.id} className="schedule-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div onClick={() => openModal(assignment)} style={{ cursor: 'pointer', flex: 1, display: 'flex' }}>
                          <span className="time">{assignment.subject}</span>
                          <span className="subject">{assignment.title}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComplete(assignment.id);
                          }}
                          style={{
                            background: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            marginLeft: '8px'
                          }}
                        >
                          ✓ إنجاز
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <div className="header-left">
              <div className="tomorrow-schedule">
                <div className="schedule-header">
                  <h3>الواجبات المنجزة</h3>
                  <span className="schedule-date">{completedAssignments.length} واجب مكتمل</span>
                </div>

                <div className="schedule-table">
                  {completedAssignments.length === 0 ? (
                    <div className="schedule-row" style={{ justifyContent: 'center', padding: '20px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>لا توجد واجبات مكتملة بعد</span>
                    </div>
                  ) : (
                    completedAssignments.slice(0, 4).map(assignment => (
                      <div key={assignment.id} className="schedule-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div onClick={() => openModal(assignment)} style={{ cursor: 'pointer', flex: 1, display: 'flex' }}>
                          <span className="time">{assignment.subject}</span>
                          <span className="subject">{assignment.title}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComplete(assignment.id);
                          }}
                          style={{
                            background: '#ff9800',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            marginLeft: '8px'
                          }}
                        >
                          ↶ إلغاء
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* قائمة الواجبات المطلوبة */}


      {showModal && selectedAssignment && (
        <AssignmentModal assignment={selectedAssignment} onClose={closeModal} />
      )}
    </div>
  );
};

export default Assignments;