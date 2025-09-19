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
      dueDate: '25/12/2024',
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
      dueDate: '26/12/2024',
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
      dueDate: '23/12/2024',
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
      dueDate: '30/12/2024',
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
      dueDate: '27/12/2024',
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

  const getCurrentDate = () => {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="assignments-main-container ">
      <header className="assignments-page-header relative overflow-hidden">
        <div className="page-header-backgrounds"></div>
        <div className="page-header-content relative z-10">
          <div className="page-header-main">

            <div className="header-info-section">
              <div className="page-info-section">
                <div className="page-info-item">
                  <div className="page-info-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                    </svg>
                  </div>
                  <div className="page-info-text">
                    <span className="page-info-label">الواجبات</span>
                    <span className="page-info-value">المطلوبة</span>
                  </div>
                </div>
                <div className="page-info-item" style={{ marginTop: '10px' }}>
                  <div className="page-info-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                    </svg>
                  </div>
                  <div className="page-info-text">
                    <span className="page-info-label">التاريخ</span>
                    <span className="page-info-value">{getCurrentDate()}</span>
                  </div>
                </div>
              </div>

              <div className="assignments-statistics">
                <div className="statistics-item">
                  <div className="statistics-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
                    </svg>
                  </div>
                  <div className="statistics-info">
                    <span className="statistics-value">{pendingAssignments.length}</span>
                    <span className="statistics-label">واجبات مطلوبة</span>
                  </div>
                </div>

                <div className="statistics-item">
                  <div className="statistics-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <div className="statistics-info">
                    <span className="statistics-value">{completedAssignments.length}</span>
                    <span className="statistics-label">واجبات مكتملة</span>
                  </div>
                </div>

                <div className="statistics-item">
                  <div className="statistics-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                    </svg>
                  </div>
                  <div className="statistics-info">
                    <span className="statistics-value">{Math.round((completedAssignments.length / assignments.length) * 100) || 0}%</span>
                    <span className="statistics-label">معدل الإنجاز</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
          <div className="page-header-main">
            <div className="header-assignments-section">
              <div className="pending-assignments-card">
                <div className="assignments-card-header">
                  <h3> الواجبات المطلوبة</h3>
                  <span className="assignments-card-subtitle">{pendingAssignments.length} واجب مكتمل</span>
                </div>

                <div className="assignments-list">
                  {pendingAssignments.length === 0 ? (
                    <div className="assignment-row" style={{ justifyContent: 'center', padding: '20px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>لا توجد واجبات مطلوبة</span>
                    </div>
                  ) : (
                    pendingAssignments.slice(0, 4).map(assignment => (
                      <div key={assignment.id} className="assignment-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div onClick={() => openModal(assignment)} style={{ cursor: 'pointer', flex: 1, display: 'flex' }}>
                          <span className="time">{assignment.subject}</span>
                          <span className="subject" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                            </svg>
                            {assignment.dueDate}
                          </span>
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
            <div className="header-assignments-section">
              <div className="completed-assignments-card">
                <div className="assignments-card-header">
                  <h3>الواجبات المنجزة</h3>
                  <span className="assignments-card-subtitle">{completedAssignments.length} واجب مكتمل</span>
                </div>

                <div className="assignments-list">
                  {completedAssignments.length === 0 ? (
                    <div className="assignment-row" style={{ justifyContent: 'center', padding: '20px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>لا توجد واجبات مكتملة بعد</span>
                    </div>
                  ) : (
                    completedAssignments.slice(0, 4).map(assignment => (
                      <div key={assignment.id} className="assignment-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div onClick={() => openModal(assignment)} style={{ cursor: 'pointer', flex: 1, display: 'flex' }}>
                          <span className="time">{assignment.subject}</span>
                          <span className="subject" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                            </svg>
                            {assignment.dueDate}
                          </span>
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