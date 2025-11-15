import React from 'react';
import { Minus, Square, X } from 'lucide-react';

function TitleBar({ title = 'Frontal' }) {
  const handleMinimize = () => {
    if (window.electronAPI) {
      window.electronAPI.minimizeWindow();
    }
  };

  const handleMaximize = () => {
    if (window.electronAPI) {
      window.electronAPI.maximizeWindow();
    }
  };

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.closeWindow();
    }
  };

  return (
    <div className="h-8 bg-gradient-to-r from-darker to-dark border-b border-primary/30 flex items-center justify-between px-4 select-none" style={{ WebkitAppRegion: 'drag' }}>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary animate-glow"></div>
        <span className="text-sm font-bold text-primary">{title}</span>
      </div>
      
      <div className="flex items-center gap-1" style={{ WebkitAppRegion: 'no-drag' }}>
        <button
          onClick={handleMinimize}
          className="w-8 h-8 flex items-center justify-center hover:bg-primary/20 rounded transition-all group"
        >
          <Minus className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
        </button>
        <button
          onClick={handleMaximize}
          className="w-8 h-8 flex items-center justify-center hover:bg-primary/20 rounded transition-all group"
        >
          <Square className="w-3 h-3 text-gray-400 group-hover:text-primary transition-colors" />
        </button>
        <button
          onClick={handleClose}
          className="w-8 h-8 flex items-center justify-center hover:bg-red-500/80 rounded transition-all group"
        >
          <X className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
        </button>
      </div>
    </div>
  );
}

export default TitleBar;
