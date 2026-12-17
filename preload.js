const { contextBridge, ipcRenderer, webUtils } = require('electron');
const { pathToFileURL } = require('url');

contextBridge.exposeInMainWorld('gopStudio', {
  isElectron: true,
  getPathForFile: (file) => {
    try {
      if (webUtils && typeof webUtils.getPathForFile === 'function') {
        return webUtils.getPathForFile(file) || '';
      }
    } catch (_) {}
    return (file && file.path) || '';
  },
  toFileUrl: (filePath) => {
    try {
      if (!filePath) return '';
      return pathToFileURL(String(filePath)).href;
    } catch (_) {
      return '';
    }
  },
  writeNowPlaying: (title) => ipcRenderer.invoke('gop:write-now-playing', title),
  minimizeApp: () => ipcRenderer.send('gop:minimize'),
  toggleMaximizeApp: () => ipcRenderer.send('gop:toggle-maximize'),
  closeApp: () => ipcRenderer.send('gop:close'),
  quit: () => ipcRenderer.send('gop:close')
});
