const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

// Keep a global reference of the window object
let mainWindow = null;
let serverProcess = null;
const isDev = process.env.NODE_ENV === 'development';
const PORT = 3000;

// Create custom menu
const createMenu = () => {
  const template = [
    {
      label: 'Scientific Webflow',
      submenu: [
        { label: 'About Scientific Webflow', role: 'about' },
        { type: 'separator' },
        { label: 'Preferences...', accelerator: 'CmdOrCtrl+,', click: () => mainWindow?.webContents.send('open-preferences') },
        { type: 'separator' },
        { label: 'Hide Scientific Webflow', accelerator: 'CmdOrCtrl+H', role: 'hide' },
        { label: 'Hide Others', accelerator: 'CmdOrCtrl+Shift+H', role: 'hideOthers' },
        { label: 'Show All', role: 'unhide' },
        { type: 'separator' },
        { label: 'Quit Scientific Webflow', accelerator: 'CmdOrCtrl+Q', role: 'quit' },
      ],
    },
    {
      label: 'File',
      submenu: [
        { label: 'New Paper', accelerator: 'CmdOrCtrl+N', click: () => mainWindow?.webContents.send('new-paper') },
        { label: 'Open Paper...', accelerator: 'CmdOrCtrl+O', click: () => openPaperDialog() },
        { type: 'separator' },
        { label: 'Export Video', accelerator: 'CmdOrCtrl+E', click: () => mainWindow?.webContents.send('export-video') },
        { label: 'Export as PDF', accelerator: 'CmdOrCtrl+Shift+E', click: () => mainWindow?.webContents.send('export-pdf') },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { label: 'Undo', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
        { label: 'Redo', accelerator: 'Shift+CmdOrCtrl+Z', role: 'redo' },
        { type: 'separator' },
        { label: 'Cut', accelerator: 'CmdOrCtrl+X', role: 'cut' },
        { label: 'Copy', accelerator: 'CmdOrCtrl+C', role: 'copy' },
        { label: 'Paste', accelerator: 'CmdOrCtrl+V', role: 'paste' },
        { label: 'Select All', accelerator: 'CmdOrCtrl+A', role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { label: 'Reload', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { label: 'Force Reload', accelerator: 'CmdOrCtrl+Shift+R', role: 'forceReload' },
        { type: 'separator' },
        { label: 'Toggle Full Screen', accelerator: 'Ctrl+CmdOrCtrl+F', role: 'togglefullscreen' },
        { type: 'separator' },
        { label: 'Toggle Developer Tools', accelerator: 'Alt+CmdOrCtrl+I', role: 'toggleDevTools' },
      ],
    },
    {
      label: 'Presentation',
      submenu: [
        { label: 'Start Presentation', accelerator: 'CmdOrCtrl+P', click: () => mainWindow?.webContents.send('start-presentation') },
        { label: 'Previous Section', accelerator: 'Left', click: () => mainWindow?.webContents.send('prev-section') },
        { label: 'Next Section', accelerator: 'Right', click: () => mainWindow?.webContents.send('next-section') },
        { type: 'separator' },
        { label: 'Toggle AI Assistant', accelerator: 'CmdOrCtrl+Shift+A', click: () => mainWindow?.webContents.send('toggle-ai') },
        { label: 'Start Recording', accelerator: 'CmdOrCtrl+Shift+R', click: () => mainWindow?.webContents.send('start-recording') },
      ],
    },
    {
      label: 'Window',
      submenu: [
        { label: 'Minimize', accelerator: 'CmdOrCtrl+M', role: 'minimize' },
        { label: 'Zoom', role: 'zoom' },
        { type: 'separator' },
        { label: 'Bring All to Front', role: 'front' },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Scientific Webflow Help',
          click: () => shell.openExternal('https://github.com/SharmaReenaDr/scientific-paper-webflow'),
        },
        { type: 'separator' },
        {
          label: 'View on GitHub',
          click: () => shell.openExternal('https://github.com/SharmaReenaDr/scientific-paper-webflow'),
        },
        {
          label: 'Report Issue',
          click: () => shell.openExternal('https://github.com/SharmaReenaDr/scientific-paper-webflow/issues'),
        },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
};

// Open paper dialog
const openPaperDialog = async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] },
    ],
  });

  if (!result.canceled && result.filePaths.length > 0) {
    mainWindow?.webContents.send('open-paper-file', result.filePaths[0]);
  }
};

// Start the Next.js server
const startNextServer = () => {
  return new Promise((resolve, reject) => {
    if (isDev) {
      // In development, assume the server is already running
      resolve();
      return;
    }

    // In production, start the Next.js server
    const serverPath = path.join(__dirname, '..', '.next', 'standalone', 'server.js');
    
    serverProcess = spawn('node', [serverPath], {
      cwd: path.join(__dirname, '..'),
      env: {
        ...process.env,
        PORT: PORT.toString(),
        NODE_ENV: 'production',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    serverProcess.stdout.on('data', (data) => {
      console.log(`Server: ${data}`);
      if (data.toString().includes('Ready') || data.toString().includes('started')) {
        resolve();
      }
    });

    serverProcess.stderr.on('data', (data) => {
      console.error(`Server Error: ${data}`);
    });

    serverProcess.on('error', (err) => {
      console.error('Failed to start server:', err);
      reject(err);
    });

    // Wait a bit for server to start
    setTimeout(resolve, 3000);
  });
};

// Create the main window
const createWindow = async () => {
  // Create the browser window with optimized settings
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1024,
    minHeight: 768,
    backgroundColor: '#030705',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 16 },
    vibrancy: 'under-window',
    visualEffectState: 'active',
    show: false, // Don't show until ready
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: true,
      allowRunningInsecureContent: false,
    },
    // macOS specific
    frame: true,
    transparent: false,
  });

  // Create menu
  createMenu();

  // Load the app
  const url = isDev ? `http://localhost:${PORT}` : `http://localhost:${PORT}`;
  
  try {
    await mainWindow.loadURL(url);
  } catch (err) {
    console.error('Failed to load URL:', err);
    // Retry after a delay
    setTimeout(async () => {
      try {
        await mainWindow.loadURL(url);
      } catch (retryErr) {
        console.error('Retry failed:', retryErr);
      }
    }, 2000);
  }

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Open DevTools in development
    if (isDev) {
      mainWindow.webContents.openDevTools({ mode: 'detach' });
    }
  });

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Handle window close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Handle web contents events
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  });
};

// App lifecycle
app.whenReady().then(async () => {
  try {
    await startNextServer();
    await createWindow();
  } catch (err) {
    console.error('Error starting app:', err);
    app.quit();
  }

  app.on('activate', () => {
    // On macOS, re-create a window when the dock icon is clicked
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Clean up server process on quit
app.on('before-quit', () => {
  if (serverProcess) {
    serverProcess.kill();
  }
});

// Handle certificate errors (for development)
app.on('certificate-error', (event, webContents, url, error, certificate, callback) => {
  if (isDev) {
    event.preventDefault();
    callback(true);
  } else {
    callback(false);
  }
});
