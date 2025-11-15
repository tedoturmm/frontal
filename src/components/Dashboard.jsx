import React, { useState, useEffect } from 'react';
import { Monitor, Fan, Gift, LogOut, Palette } from 'lucide-react';
import TitleBar from './TitleBar';
import SystemInfo from './SystemInfo';
import FanControl from './FanControl';
import RGBControl from './RGBControl';
import Promotions from './Promotions';

function Dashboard({ token, onLogout }) {
  const [activeTab, setActiveTab] = useState('system');
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/user/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setUser(data);
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const tabs = [
    { id: 'system', label: 'System Info', icon: Monitor },
    { id: 'fan', label: 'Fan Control', icon: Fan },
    { id: 'rgb', label: 'RGB Control', icon: Palette },
    { id: 'promo', label: 'Promotions', icon: Gift },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-darker via-dark to-card">
      <TitleBar title="Frontal Manager" />
      
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-card to-cardHover border-b border-primary/30 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-neon'
                      : 'text-gray-400 hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-2 px-4 py-2 bg-darker/50 rounded-xl border border-primary/30">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm text-gray-300">{user.username}</span>
              </div>
            )}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all border border-red-500/30"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        {activeTab === 'system' && <SystemInfo token={token} />}
        {activeTab === 'fan' && <FanControl />}
        {activeTab === 'rgb' && <RGBControl token={token} />}
        {activeTab === 'promo' && <Promotions token={token} />}
      </div>
    </div>
  );
}

export default Dashboard;
