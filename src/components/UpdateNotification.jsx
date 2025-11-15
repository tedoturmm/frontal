import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

function UpdateNotification() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateDownloaded, setUpdateDownloaded] = useState(false);

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.onUpdateAvailable(() => {
        setUpdateAvailable(true);
      });

      window.electronAPI.onUpdateDownloaded(() => {
        setUpdateDownloaded(true);
      });
    }
  }, []);

  const handleInstall = () => {
    if (window.electronAPI) {
      window.electronAPI.installUpdate();
    }
  };

  if (!updateAvailable && !updateDownloaded) return null;

  return (
    <div className="fixed top-4 right-4 bg-gradient-to-br from-card to-cardHover border border-primary/30 rounded-xl p-4 shadow-neon z-50 max-w-sm animate-in">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Download className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-primary mb-1">
            {updateDownloaded ? 'Update Ready!' : 'Update Available'}
          </h3>
          <p className="text-sm text-gray-400 mb-3">
            {updateDownloaded
              ? 'Restart to install the latest version'
              : 'Downloading update in background...'}
          </p>
          {updateDownloaded && (
            <button
              onClick={handleInstall}
              className="w-full py-2 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-neon transition-all"
            >
              Restart Now
            </button>
          )}
        </div>
        <button
          onClick={() => {
            setUpdateAvailable(false);
            setUpdateDownloaded(false);
          }}
          className="text-gray-500 hover:text-gray-300"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default UpdateNotification;
