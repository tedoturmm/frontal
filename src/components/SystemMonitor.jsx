import React, { useState, useEffect } from 'react';

const SystemMonitor = () => {
  const [systemInfo, setSystemInfo] = useState(null);
  const [dynamicInfo, setDynamicInfo] = useState(null);
  const [liveMonitoring, setLiveMonitoring] = useState(true);

  useEffect(() => {
    loadSystemInfo();
    const interval = setInterval(loadDynamicInfo, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadSystemInfo = async () => {
    if (window.electronAPI) {
      const info = await window.electronAPI.getSystemInfo();
      setSystemInfo(info);
    }
  };

  const loadDynamicInfo = async () => {
    if (window.electronAPI) {
      const info = await window.electronAPI.getDynamicInfo();
      setDynamicInfo(info);
    }
  };

  const StatCard = ({ title, icon, children, iconBg = 'bg-cyan-500/20' }) => (
    <div className="bg-[#1a2332] rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all">
      <div className="flex items-center gap-3 mb-5">
        <div className={`${iconBg} p-2 rounded-lg`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-lg font-bold text-cyan-400">{title}</h3>
      </div>
      {children}
    </div>
  );

  const InfoRow = ({ label, value, valueColor = 'text-white' }) => (
    <div className="flex justify-between items-center py-2.5">
      <span className="text-gray-400 text-sm">{label}:</span>
      <span className={`font-semibold ${valueColor}`}>{value}</span>
    </div>
  );

  const ProgressBar = ({ value, label }) => {
    const getColor = () => {
      if (value < 50) return 'from-cyan-500 to-blue-500';
      if (value < 80) return 'from-blue-500 to-purple-500';
      return 'from-purple-500 to-pink-500';
    };

    return (
      <div className="mt-3">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400 text-sm">{label}:</span>
          <span className="text-cyan-400 font-semibold">{value}%</span>
        </div>
        <div className="w-full h-2 bg-gray-700/50 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getColor()} transition-all duration-500`}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    );
  };

  if (!systemInfo) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-cyan-400">System Information</h2>
        <button
          onClick={() => setLiveMonitoring(!liveMonitoring)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            liveMonitoring
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-gray-700/50 text-gray-400 border border-gray-600'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${liveMonitoring ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></span>
          Live Monitoring
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* CPU */}
        <StatCard title="CPU" icon="🖥️" iconBg="bg-cyan-500/20">
          <InfoRow label="Model" value={systemInfo.cpu?.brand || 'N/A'} />
          <InfoRow label="Cores" value={systemInfo.cpu?.cores || 'N/A'} />
          <InfoRow label="Speed" value={`${systemInfo.cpu?.speed || 0} GHz`} />
          <InfoRow label="Temperature" value={dynamicInfo?.cpu?.temperature ? `${dynamicInfo.cpu.temperature}°C` : 'N/A'} valueColor="text-cyan-400" />
          {dynamicInfo?.cpu && (
            <ProgressBar value={dynamicInfo.cpu.load} label="Load" />
          )}
        </StatCard>

        {/* RAM */}
        <StatCard title="RAM" icon="💾" iconBg="bg-blue-500/20">
          <InfoRow label="Total" value={`${systemInfo.ram?.total || 0} GB`} />
          <InfoRow label="Used" value={`${systemInfo.ram?.used || 0} GB`} />
          <InfoRow label="Free" value={`${systemInfo.ram?.free || 0} GB`} />
          {dynamicInfo?.ram && (
            <ProgressBar value={dynamicInfo.ram.used} label="Usage" />
          )}
        </StatCard>

        {/* GPU */}
        {systemInfo.gpu && systemInfo.gpu[0] && (
          <StatCard title="GPU" icon="🎮" iconBg="bg-purple-500/20">
            <InfoRow label="Model" value={systemInfo.gpu[0].model || 'N/A'} />
            <InfoRow label="VRAM" value={`${systemInfo.gpu[0].vram || 0} MB`} />
            <InfoRow label="Temperature" value={dynamicInfo?.gpu?.[0]?.temperature ? `${dynamicInfo.gpu[0].temperature}°C` : 'N/A'} valueColor="text-cyan-400" />
            {dynamicInfo?.gpu && dynamicInfo.gpu[0] && (
              <>
                <ProgressBar value={dynamicInfo.gpu[0].load} label="Load" />
                <InfoRow label="Fan Speed" value={dynamicInfo.gpu[0].fanSpeed ? `${dynamicInfo.gpu[0].fanSpeed}%` : 'N/A'} valueColor="text-cyan-400" />
              </>
            )}
          </StatCard>
        )}

        {/* Motherboard */}
        <StatCard title="Motherboard" icon="⚡" iconBg="bg-yellow-500/20">
          <InfoRow label="Manufacturer" value={systemInfo.motherboard?.manufacturer || 'N/A'} />
          <InfoRow label="Model" value={systemInfo.motherboard?.model || 'N/A'} />
        </StatCard>

        {/* Storage */}
        {systemInfo.storage && systemInfo.storage.map((disk, idx) => (
          <StatCard key={idx} title="Storage" icon="💿" iconBg="bg-green-500/20">
            <InfoRow label="Type" value={disk.type || 'SSD'} valueColor="text-cyan-400" />
            <InfoRow label="Size" value={`${disk.size || 0} GB`} />
            {dynamicInfo?.storage && dynamicInfo.storage[idx] && (
              <ProgressBar value={dynamicInfo.storage[idx].used} label="Usage" />
            )}
          </StatCard>
        ))}
      </div>
    </div>
  );
};

export default SystemMonitor;
