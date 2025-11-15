const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
const si = require('systeminformation');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    transparent: false,
    backgroundColor: '#0a0a14',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Always load from Vite dev server when running npm run dev
  const isDev = !app.isPackaged;
  
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Disable DevTools completely
  mainWindow.webContents.on('before-input-event', (event, input) => {
    // Block all DevTools shortcuts
    if (input.control && input.shift && input.key.toLowerCase() === 'i') {
      event.preventDefault();
    }
    if (input.key === 'F12') {
      event.preventDefault();
    }
    // Ctrl+R to refresh
    if (input.control && input.key.toLowerCase() === 'r') {
      event.preventDefault();
      mainWindow.webContents.reload();
    }
  });

  // Prevent DevTools from being opened
  mainWindow.webContents.on('devtools-opened', () => {
    mainWindow.webContents.closeDevTools();
  });

  // Disable native context menu (we use custom React context menu)
  mainWindow.webContents.on('context-menu', (event) => {
    event.preventDefault();
  });

  // Auto-updater
  autoUpdater.checkForUpdatesAndNotify();
  
  autoUpdater.on('update-available', () => {
    mainWindow.webContents.send('update-available');
  });

  autoUpdater.on('update-downloaded', () => {
    mainWindow.webContents.send('update-downloaded');
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers for system information
ipcMain.handle('get-system-info', async () => {
  try {
    const [cpu, mem, graphics, osInfo, motherboard, disk, fsSize] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.graphics(),
      si.osInfo(),
      si.baseboard(),
      si.diskLayout(),
      si.fsSize()
    ]);

    return {
      cpu: {
        manufacturer: cpu.manufacturer,
        brand: cpu.brand,
        cores: cpu.cores,
        speed: cpu.speed
      },
      ram: {
        total: Math.round(mem.total / (1024 ** 3)),
        used: Math.round(mem.used / (1024 ** 3)),
        free: Math.round(mem.free / (1024 ** 3))
      },
      gpu: graphics.controllers.map(gpu => ({
        model: gpu.model,
        vram: gpu.vram,
        vendor: gpu.vendor
      })),
      motherboard: {
        manufacturer: motherboard.manufacturer,
        model: motherboard.model
      },
      storage: disk.map(d => ({
        type: d.type,
        name: d.name,
        size: Math.round(d.size / (1024 ** 3))
      })),
      os: {
        platform: osInfo.platform,
        distro: osInfo.distro,
        release: osInfo.release
      }
    };
  } catch (error) {
    console.error('Error getting system info:', error);
    return null;
  }
});

ipcMain.handle('get-realtime-stats', async () => {
  try {
    const [cpuTemp, cpuLoad, mem, graphics] = await Promise.all([
      si.cpuTemperature(),
      si.currentLoad(),
      si.mem(),
      si.graphics()
    ]);

    return {
      cpu: {
        temperature: cpuTemp.main || cpuTemp.cores?.[0] || 'N/A',
        load: Math.round(cpuLoad.currentLoad)
      },
      ram: {
        used: Math.round((mem.used / mem.total) * 100)
      },
      gpu: graphics.controllers.map(gpu => ({
        temperature: gpu.temperatureGpu || 'N/A',
        load: gpu.utilizationGpu || 0,
        fanSpeed: gpu.fanSpeed || 'N/A'
      }))
    };
  } catch (error) {
    console.error('Error getting realtime stats:', error);
    return {
      cpu: { temperature: 'N/A', load: 0 },
      ram: { used: 0 },
      gpu: [{ temperature: 'N/A', load: 0, fanSpeed: 'N/A' }]
    };
  }
});

// Install update
ipcMain.on('install-update', () => {
  autoUpdater.quitAndInstall();
});

// Window controls
ipcMain.on('window-minimize', () => {
  mainWindow.minimize();
});

ipcMain.on('window-maximize', () => {
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.on('window-close', () => {
  mainWindow.close();
});
