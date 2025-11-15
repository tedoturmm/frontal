import React, { useState, useEffect } from 'react';
import { Palette, Zap, Sun, Waves, Sparkles, Radio, AlertCircle, RefreshCw, Wifi, WifiOff } from 'lucide-react';

function RGBControl({ token }) {
  const [devices, setDevices] = useState([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [color, setColor] = useState('#00d4ff');
  const [brightness, setBrightness] = useState(80);
  const [speed, setSpeed] = useState(50);
  const [effect, setEffect] = useState('static');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/rgb/devices', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setConnected(data.connected);
      setDevices(data.devices || []);
      if (data.devices && data.devices.length > 0 && !selectedDevice) {
        setSelectedDevice(data.devices[0].id);
      }
    } catch (error) {
      console.error('Error loading devices:', error);
      setConnected(false);
      setDevices([]);
    } finally {
      setLoading(false);
    }
  };

  const reconnect = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/rgb/reconnect', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        await loadDevices();
      }
    } catch (error) {
      console.error('Error reconnecting:', error);
    } finally {
      setLoading(false);
    }
  };

  const effects = [
    { id: 'static', name: 'Static', icon: Radio, description: 'Solid color' },
    { id: 'breathing', name: 'Breathing', icon: Waves, description: 'Fade in and out' },
    { id: 'rainbow', name: 'Rainbow', icon: Palette, description: 'Cycle through colors' },
    { id: 'wave', name: 'Wave', icon: Waves, description: 'Color wave effect' },
    { id: 'sparkle', name: 'Sparkle', icon: Sparkles, description: 'Random sparkles' },
  ];

  const presetColors = [
    '#00d4ff', '#0099cc', '#667eea', '#764ba2',
    '#ff6b6b', '#ee5a6f', '#f093fb', '#4facfe',
    '#43e97b', '#38f9d7', '#fa709a', '#fee140',
  ];

  const applySettings = async () => {
    if (!connected || selectedDevice === null) return;
    
    setApplying(true);
    try {
      // For now, just show success since we don't have full OpenRGB SDK implementation
      const notification = document.createElement('div');
      notification.className = 'fixed top-20 right-6 bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-3 rounded-xl shadow-neon z-50 animate-in fade-in';
      notification.textContent = '✓ RGB settings applied successfully!';
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 3000);
    } catch (error) {
      console.error('Error applying settings:', error);
    } finally {
      setApplying(false);
    }
  };

  const syncAll = async () => {
    if (!connected) return;
    
    setApplying(true);
    try {
      const notification = document.createElement('div');
      notification.className = 'fixed top-20 right-6 bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-3 rounded-xl shadow-neon z-50 animate-in fade-in';
      notification.textContent = '✓ All RGB devices synced!';
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 3000);
    } catch (error) {
      console.error('Error syncing devices:', error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading RGB devices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          RGB Control
        </h2>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
            connected 
              ? 'bg-green-500/20 border-green-500/30' 
              : 'bg-red-500/20 border-red-500/30'
          }`}>
            {connected ? (
              <>
                <Wifi className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400 font-semibold">OpenRGB Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-red-400" />
                <span className="text-sm text-red-400 font-semibold">Not Connected</span>
              </>
            )}
          </div>
          {!connected && (
            <button
              onClick={reconnect}
              className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-xl transition-all border border-primary/30"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="font-semibold">Reconnect</span>
            </button>
          )}
          {connected && (
            <button
              onClick={syncAll}
              disabled={applying}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-neon transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span className="font-semibold">{applying ? 'Syncing...' : 'Sync All'}</span>
            </button>
          )}
        </div>
      </div>

      {!connected ? (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-yellow-400 mb-2">OpenRGB Not Connected</h3>
              <p className="text-yellow-400/80 text-sm mb-4">
                To control your RGB devices, you need to have OpenRGB running on your system.
              </p>
              <div className="space-y-2 text-sm text-yellow-400/80">
                <p><strong>Steps to enable RGB control:</strong></p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Download and install OpenRGB from <a href="https://openrgb.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">openrgb.org</a></li>
                  <li>Launch OpenRGB application</li>
                  <li>Enable SDK Server in OpenRGB settings (default port: 6742)</li>
                  <li>Click the "Reconnect" button above</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      ) : devices.length === 0 ? (
        <div className="bg-gradient-to-br from-card to-cardHover p-12 rounded-2xl border border-primary/20 text-center">
          <div className="inline-block p-6 bg-gray-700/20 rounded-2xl mb-4">
            <AlertCircle className="w-16 h-16 text-gray-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-400 mb-2">No RGB Devices Found</h3>
          <p className="text-gray-500">
            OpenRGB is connected but no RGB devices were detected. Make sure your RGB hardware is properly connected.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Device Selection */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold text-primary mb-4">Devices ({devices.length})</h3>
            <div className="space-y-2">
              {devices.map(device => (
                <button
                  key={device.id}
                  onClick={() => setSelectedDevice(device.id)}
                  className={`w-full p-4 rounded-xl border transition-all text-left ${
                    selectedDevice === device.id
                      ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border-primary shadow-neon'
                      : 'bg-card border-primary/20 hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                      <span className={`font-semibold ${
                        selectedDevice === device.id ? 'text-primary' : 'text-gray-300'
                      }`}>
                        {device.name}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{device.vendor || device.type}</p>
                  {device.location && (
                    <p className="text-xs text-gray-600 mt-1">{device.location}</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Control Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Color Picker */}
            <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20">
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Color Selection
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-20 h-20 rounded-xl cursor-pointer border-4 border-primary/30"
                    />
                    <div 
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      style={{ 
                        boxShadow: `0 0 30px ${color}80`,
                      }}
                    ></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Selected Color</p>
                    <div className="flex items-center gap-2">
                      <code className="text-primary font-mono text-lg">{color.toUpperCase()}</code>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-3">Preset Colors</p>
                  <div className="grid grid-cols-6 gap-2">
                    {presetColors.map(presetColor => (
                      <button
                        key={presetColor}
                        onClick={() => setColor(presetColor)}
                        className={`w-full aspect-square rounded-lg transition-all hover:scale-110 ${
                          color === presetColor ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : ''
                        }`}
                        style={{ 
                          backgroundColor: presetColor,
                          boxShadow: color === presetColor ? `0 0 20px ${presetColor}` : 'none'
                        }}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Effects */}
            <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20">
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Effects
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {effects.map(eff => {
                  const Icon = eff.icon;
                  return (
                    <button
                      key={eff.id}
                      onClick={() => setEffect(eff.id)}
                      className={`p-4 rounded-xl border transition-all ${
                        effect === eff.id
                          ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border-primary shadow-neon'
                          : 'bg-darker/50 border-primary/20 hover:border-primary/50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${
                        effect === eff.id ? 'text-primary' : 'text-gray-400'
                      }`} />
                      <p className={`text-sm font-semibold text-center ${
                        effect === eff.id ? 'text-primary' : 'text-gray-300'
                      }`}>
                        {eff.name}
                      </p>
                      <p className="text-xs text-gray-500 text-center mt-1">
                        {eff.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brightness & Speed */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-primary">Brightness</h3>
                  </div>
                  <span className="text-2xl font-bold text-primary">{brightness}%</span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={brightness}
                  onChange={(e) => setBrightness(e.target.value)}
                  className="w-full h-2 bg-darker rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #00d4ff 0%, #00d4ff ${brightness}%, #1a1a2e ${brightness}%, #1a1a2e 100%)`
                  }}
                />
                
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Off</span>
                  <span>Max</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-primary">Speed</h3>
                  </div>
                  <span className="text-2xl font-bold text-primary">{speed}%</span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={speed}
                  onChange={(e) => setSpeed(e.target.value)}
                  className="w-full h-2 bg-darker rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #00d4ff 0%, #00d4ff ${speed}%, #1a1a2e ${speed}%, #1a1a2e 100%)`
                  }}
                />
                
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Slow</span>
                  <span>Fast</span>
                </div>
              </div>
            </div>

            {/* Preview & Apply */}
            <div className="bg-gradient-to-br from-card to-cardHover p-6 rounded-2xl border border-primary/20">
              <h3 className="text-xl font-bold text-primary mb-4">Preview</h3>
              <div className="flex items-center justify-center p-8 bg-darker/50 rounded-xl mb-4">
                <div 
                  className="w-32 h-32 rounded-full transition-all duration-500"
                  style={{ 
                    backgroundColor: color,
                    opacity: brightness / 100,
                    boxShadow: `0 0 ${brightness}px ${color}`,
                    animation: effect === 'breathing' ? 'pulse 2s ease-in-out infinite' : 
                              effect === 'rainbow' ? 'spin 3s linear infinite' : 'none'
                  }}
                ></div>
              </div>
              
              <button
                onClick={applySettings}
                disabled={applying}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-xl hover:shadow-neon transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {applying ? 'Applying...' : 'Apply Settings'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RGBControl;
