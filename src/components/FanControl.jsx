import React, { useState, useEffect } from 'react';
import { Fan, Thermometer, Gauge, AlertTriangle } from 'lucide-react';

function FanControl() {
  const [cpuFanSpeed, setCpuFanSpeed] = useState(50);
  const [gpuFanMode, setGpuFanMode] = useState('auto');
  const [gpuFanSpeed, setGpuFanSpeed] = useState(50);
  const [realtimeStats, setRealtimeStats] = useState(null);

  useEffect(() => {
    const interval = setInterval(loadStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    if (window.electronAPI) {
      const stats = await window.electronAPI.getRealtimeStats();
      setRealtimeStats(stats);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Fan Control
        </h2>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
        <p className="text-yellow-400 text-sm">
          Note: Fan control requires hardware support and may not work on all systems. This interface shows current speeds and allows adjustments where supported.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU Fan Control */}
        <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Fan className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary">CPU Fan</h3>
          </div>

          {realtimeStats && (
            <div className="bg-darker/50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-red-400" />
                  <span className="text-gray-400 text-sm">Temperature:</span>
                </div>
                <span className="text-primary font-semibold">
                  {typeof realtimeStats.cpu.temperature === 'number' ? `${realtimeStats.cpu.temperature}°C` : realtimeStats.cpu.temperature}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-400 text-sm">Load:</span>
                </div>
                <span className="text-primary font-semibold">{realtimeStats.cpu.load}%</span>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-gray-300 font-medium">Fan Speed</label>
              <span className="text-2xl font-bold text-primary">{cpuFanSpeed}%</span>
            </div>
            
            <input
              type="range"
              min="0"
              max="100"
              value={cpuFanSpeed}
              onChange={(e) => setCpuFanSpeed(e.target.value)}
              className="w-full h-2 bg-darker rounded-full appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #00d4ff 0%, #00d4ff ${cpuFanSpeed}%, #1a1a2e ${cpuFanSpeed}%, #1a1a2e 100%)`
              }}
            />
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* GPU Fan Control */}
        <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Fan className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-purple-400">GPU Fan</h3>
          </div>

          {realtimeStats?.gpu[0] && (
            <div className="bg-darker/50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-red-400" />
                  <span className="text-gray-400 text-sm">Temperature:</span>
                </div>
                <span className="text-purple-400 font-semibold">
                  {typeof realtimeStats.gpu[0].temperature === 'number' ? `${realtimeStats.gpu[0].temperature}°C` : realtimeStats.gpu[0].temperature}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-blue-400" />
                  <span className="text-gray-400 text-sm">Load:</span>
                </div>
                <span className="text-purple-400 font-semibold">{realtimeStats.gpu[0].load}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Fan className="w-4 h-4 text-green-400" />
                  <span className="text-gray-400 text-sm">Current Fan:</span>
                </div>
                <span className="text-purple-400 font-semibold">
                  {typeof realtimeStats.gpu[0].fanSpeed === 'number' ? `${realtimeStats.gpu[0].fanSpeed}%` : realtimeStats.gpu[0].fanSpeed}
                </span>
              </div>
            </div>
          )}

          <div className="space-y-4 mb-6">
            <label className="text-gray-300 font-medium block">Mode</label>
            <div className="flex gap-3">
              <button
                onClick={() => setGpuFanMode('auto')}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  gpuFanMode === 'auto'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-neon'
                    : 'bg-darker/50 text-gray-400 hover:text-primary border border-primary/30'
                }`}
              >
                Auto
              </button>
              <button
                onClick={() => setGpuFanMode('manual')}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  gpuFanMode === 'manual'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-neon'
                    : 'bg-darker/50 text-gray-400 hover:text-primary border border-primary/30'
                }`}
              >
                Manual
              </button>
            </div>
          </div>

          {gpuFanMode === 'manual' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-gray-300 font-medium">Fan Speed</label>
                <span className="text-2xl font-bold text-purple-400">{gpuFanSpeed}%</span>
              </div>
              
              <input
                type="range"
                min="0"
                max="100"
                value={gpuFanSpeed}
                onChange={(e) => setGpuFanSpeed(e.target.value)}
                className="w-full h-2 bg-darker rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${gpuFanSpeed}%, #1a1a2e ${gpuFanSpeed}%, #1a1a2e 100%)`
                }}
              />
              
              <div className="flex justify-between text-xs text-gray-500">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FanControl;
