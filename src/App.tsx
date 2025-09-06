import React, { useState } from 'react';
import { Home, TrendingUp, Bell, MessageCircle, User, BarChart3 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Portfolio from './components/Portfolio';
import News from './components/News';
import SectorHeatmap from './components/SectorHeatmap';
import Alerts from './components/Alerts';
import QnA from './components/QnA';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home, component: Dashboard },
    { id: 'portfolio', label: 'Portfolio', icon: TrendingUp, component: Portfolio },
    { id: 'news', label: 'News', icon: BarChart3, component: News },
    { id: 'heatmap', label: 'Sectors', icon: BarChart3, component: SectorHeatmap },
    { id: 'alerts', label: 'Alerts', icon: Bell, component: Alerts },
    { id: 'qna', label: 'Q&A', icon: MessageCircle, component: QnA },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || Dashboard;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">InvestCopilot</h1>
              <p className="text-sm text-gray-500">Smart investing for India</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Market Open</span>
          </div>
        </div>
      </header>

      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-green-600 bg-green-50' 
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-500'}`} />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;