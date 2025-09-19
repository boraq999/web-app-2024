import React from 'react';

const NavigationMenu = ({ activeTab = 'Home', onTabChange }) => {
    const menuItems = [
        { 
            icon: '🏠', 
            label: 'الرئيسية', 
            id: 'home'
        },
        { 
            icon: '📝', 
            label: 'الواجبات', 
            id: 'assignments'
        },
        { 
            icon: '📊', 
            label: 'الامتحانات', 
            id: 'exams'
        },
        { 
            icon: '📅', 
            label: 'الجدول', 
            id: 'schedule'
        }
    ];

    const handleTabClick = (item) => {
        if (onTabChange) {
            onTabChange(item.id, item.label);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderRadius: '24px',
            padding: '6px',
            display: 'flex',
            gap: '2px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid #F0F0F050',
            zIndex: 1000,
            backgroundColor: '#2E343C',
            backdropFilter: 'blur(10px)',
        }}>
            {menuItems.map((item, index) => {
                const isActive = activeTab === item.label;
                
                return (
                    <button 
                        key={index} 
                        onClick={() => handleTabClick(item)}
                        style={{
                            background: isActive ? '#F0F0F0' : 'transparent',
                            background: isActive ? '#dddddd' : 'transparent',
                            border: 'none',
                            borderRadius: '20px',
                            padding: '12px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            color: isActive ? '#000000' : '#8E8E93',
                            fontSize: '14px',
                            fontWeight: '500',
                            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                            transition: 'all 0.2s ease',
                            minHeight: '44px',
                            outline: 'none',
                            minWidth: isActive ? 'auto' : '44px',
                            justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive) {
                                e.target.style.backgroundColor = '#F8F8F8';
                                e.target.style.backgroundColor = '#374A58';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive) {
                                e.target.style.backgroundColor = 'transparent';
                            }
                        }}
                    >
                        <span style={{ 
                            fontSize: '20px',
                            lineHeight: '1'
                        }}>
                            {item.icon}
                        </span>
                        {isActive && (
                            <span style={{
                                fontSize: '14px',
                                fontWeight: '500',
                                whiteSpace: 'nowrap'
                            }}>
                                {item.label}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default NavigationMenu;
