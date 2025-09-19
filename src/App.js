import React, { useState } from 'react';
import './App.css';
import MyPanal from './pages/MyPanal';
import MyDash from './pages/MyDash';
import MyDesign from './pages/MyDesign';
import Assignments from './pages/Assignments';
import NavigationMenu from './components/NavigationMenu';

function App() {
  const [activeTab, setActiveTab] = useState('الرئيسية');

  const handleTabChange = (tabId, tabLabel) => {
    setActiveTab(tabLabel);
  };

  const renderCurrentPage = () => {
    switch(activeTab) {
      case 'الواجبات':
        return <Assignments />;
      case 'الرئيسية':
      default:
        return (
          <>
            <MyDesign />
            <MyDash/>
          </>
        );
    }
  };

  return (
    <div className="App">
        {renderCurrentPage()}
        <NavigationMenu 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />
    </div>
  );
}

export default App;
