import React, { useState, useEffect } from 'react';
import { Cpu, MemoryStick, HardDrive, Gauge, Thermometer } from 'lucide-react';

function SystemInfo({ token }) {
  const [systemInfo, setSystemInfo] = useState(null);
  const [realtimeStats, setRealtimeStats] = useState(null);

  useEffect(() => {
    loadSystemInfo();
    const interval = setInterval(loadRealtimeStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadSystemInfo = async () => {
    if (window.electronAPI) {
      const info = await window.electronAPI.getSystemInfo();
      setSystemInfo(info);
      
      // Sync to backend
      await fetch('http://localhost:3001/api/user/system-info', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ systemInfo: info })
      });
    }
  };

  const loadRealtimeStats = async () => {
    if (window.electronAPI) {
      const stats = await window.electronAPI.getRealtimeStats();
      setRealtimeStats(stats);
    }
  };

  if (!systemInfo) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading system information...</p>
        </div>
      </div>
    );
  }

  const InfoCard = ({ icon: Icon, title, children, color = "primary" }) => (
    <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all hover:shadow-neon group">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-3 bg-${color}/20 rounded-xl group-hover:bg-${color}/30 transition-all`}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
        <h3 className="text-xl font-bold text-primary">{title}</h3>
      </div>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );

  const StatRow = ({ label, value, highlight = false }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-700/30 last:border-0">
      <span className="text-gray-400 text-sm">{label}:</span>
      <span className={`font-semibold ${highlight ? 'text-primary' : 'text-gray-200'}`}>
        {value}
      </span>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          System Information
        </h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-xl border border-green-500/30">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-green-400">Live Monitoring</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* CPU Card */}
        <InfoCard icon={Cpu} title="CPU" color="primary">
          <StatRow label="Model" value={systemInfo.cpu.brand} />
          <StatRow label="Cores" value={systemInfo.cpu.cores} />
          <StatRow label="Speed" value={`${systemInfo.cpu.speed} GHz`} />
          {realtimeStats && (
            <>
              <StatRow 
                label="Temperature" 
                value={typeof realtimeStats.cpu.temperature === 'number' ? `${realtimeStats.cpu.temperature}°C` : realtimeStats.cpu.temperature}
                highlight
              />
              <StatRow 
                label="Load" 
                value={`${realtimeStats.cpu.load}%`}
                highlight
              />
              <div className="mt-3">
                <div className="w-full bg-darker rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                    style={{ width: `${realtimeStats.cpu.load}%` }}
                  ></div>
                </div>
              </div>
            </>
          )}
        </InfoCard>

        {/* RAM Card */}
        <InfoCard icon={MemoryStick} title="RAM" color="primary">
          <StatRow label="Total" value={`${systemInfo.ram.total} GB`} />
          <StatRow label="Used" value={`${systemInfo.ram.used} GB`} />
          <StatRow label="Free" value={`${systemInfo.ram.free} GB`} />
          {realtimeStats && (
            <>
              <StatRow 
                label="Usage" 
                value={`${realtimeStats.ram.used}%`}
                highlight
              />
              <div className="mt-3">
                <div className="w-full bg-darker rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500"
                    style={{ width: `${realtimeStats.ram.used}%` }}
                  ></div>
                </div>
              </div>
            </>
          )}
        </InfoCard>

        {/* GPU Card */}
        <InfoCard icon={Gauge} title="GPU" color="primary">
          {systemInfo.gpu.map((gpu, idx) => (
            <div key={idx} className="space-y-2">
              <StatRow label="Model" value={gpu.model} />
              <StatRow label="VRAM" value={`${gpu.vram} MB`} />
              {realtimeStats?.gpu[idx] && (
                <>
                  <StatRow 
                    label="Temperature" 
                    value={typeof realtimeStats.gpu[idx].temperature === 'number' ? `${realtimeStats.gpu[idx].temperature}°C` : realtimeStats.gpu[idx].temperature}
                    highlight
                  />
                  <StatRow 
                    label="Load" 
                    value={`${realtimeStats.gpu[idx].load}%`}
                    highlight
                  />
                  <StatRow 
                    label="Fan Speed" 
                    value={typeof realtimeStats.gpu[idx].fanSpeed === 'number' ? `${realtimeStats.gpu[idx].fanSpeed}%` : realtimeStats.gpu[idx].fanSpeed}
                    highlight
                  />
                  <div className="mt-3">
                    <div className="w-full bg-darker rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500"
                        style={{ width: `${realtimeStats.gpu[idx].load}%` }}
                      ></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </InfoCard>

        {/* Motherboard Card */}
        <InfoCard icon={Cpu} title="Motherboard" color="primary">
          <StatRow label="Manufacturer" value={systemInfo.motherboard.manufacturer} />
          <StatRow label="Model" value={systemInfo.motherboard.model} />
        </InfoCard>

        {/* Storage Card */}
        <InfoCard icon={HardDrive} title="Storage" color="primary">
          {systemInfo.storage.map((disk, idx) => (
            <div key={idx} className="space-y-2 pb-3 last:pb-0">
              <StatRow label="Type" value={disk.type} />
              <StatRow label="Size" value={`${disk.size} GB`} />
              {idx < systemInfo.storage.length - 1 && (
                <div className="border-t border-gray-700/50 mt-3"></div>
              )}
            </div>
          ))}
        </InfoCard>
      </div>
    </div>
  );
}

export default SystemInfo;
