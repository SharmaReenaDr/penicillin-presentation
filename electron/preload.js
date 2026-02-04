const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // App info
  platform: process.platform,
  
  // IPC methods
  send: (channel, data) => {
    const validChannels = [
      'start-presentation',
      'prev-section',
      'next-section',
      'toggle-ai',
      'start-recording',
      'export-video',
      'export-pdf',
      'new-paper',
      'open-preferences',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },
  
  receive: (channel, func) => {
    const validChannels = [
      'start-presentation',
      'prev-section',
      'next-section',
      'toggle-ai',
      'start-recording',
      'export-video',
      'export-pdf',
      'new-paper',
      'open-paper-file',
      'open-preferences',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  },
  
  removeListener: (channel, func) => {
    const validChannels = [
      'start-presentation',
      'prev-section',
      'next-section',
      'toggle-ai',
      'start-recording',
      'export-video',
      'export-pdf',
      'new-paper',
      'open-paper-file',
      'open-preferences',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.removeListener(channel, func);
    }
  },

  // App control
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),
  
  // Native features
  showOpenDialog: (options) => ipcRenderer.invoke('show-open-dialog', options),
  showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
});
