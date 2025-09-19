
import React, { useState } from 'react';
import NavigationMenu from '../components/NavigationMenu';
import {
    DashboardHeader,
    ProgressCard,
    StatsCard,
    AssignmentsCard,
    ExamsCard,
    AnnouncementsCard,
    ScheduleCard,
    RecentLessonsCard
} from '../components/MyDash';
import './MyDash.css';

function MyDash() {
    const [activeTab, setActiveTab] = useState('Home');

    const handleTabChange = (tabId, tabLabel) => {
        setActiveTab(tabLabel);
        console.log(`تم النقر على تبويب: ${tabLabel} (${tabId})`);
        // يمكن إضافة منطق التنقل هنا
    };

    return (
        <div className="dashboard-container">
            <DashboardHeader />
            <div className="dashboard-content">
                <div className="dashboard-grid">
                    <ProgressCard />
                    <StatsCard />
                    <AssignmentsCard />
                    <ExamsCard />
                    <AnnouncementsCard />
                    <ScheduleCard />
                    <RecentLessonsCard />
                </div>
            </div>

            <NavigationMenu
                activeTab={activeTab}
                onTabChange={handleTabChange}
            />
        </div>
    );
}

export default MyDash;