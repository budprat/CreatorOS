import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import ContentGenerator from './components/ContentGenerator';
import ContentLibrary from './components/ContentLibrary';
import TrendAnalysis from './components/TrendAnalysis';
import VoiceLab from './components/VoiceLab';
import Analytics from './components/Analytics';
import Scheduler from './components/Scheduler';
import Settings from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'generate':
        return <ContentGenerator />;
      case 'library':
        return <ContentLibrary />;
      case 'trends':
        return <TrendAnalysis />;
      case 'voice':
        return <VoiceLab />;
      case 'analytics':
        return <Analytics />;
      case 'scheduler':
        return <Scheduler />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;