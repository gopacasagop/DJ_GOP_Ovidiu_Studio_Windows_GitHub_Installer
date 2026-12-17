const { app, BrowserWindow, ipcMain, session } = require('electron');
const path = require('path');
const fs = require('fs');

app.setAppUserModelId('ro.djgopovidiu.studio.profesional');

let mainWindow = null;

function getIconPath() {
  const icoPath = path.join(__dirname, 'build', 'icon.ico');
  if (fs.existsSync(icoPath)) return icoPath;
  return path.join(__dirname, 'build', 'icon.png');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1366,
    height: 820,
    minWidth: 1024,
    minHeight: 680,
    frame: false,
    backgroundColor: '#070b14',
    icon: getIconPath(),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      webSecurity: false,
      backgroundThrottling: false
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'src', 'DJ_GOP_Ovidiu_Studio_Profesional.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    if (permission === 'media' || permission === 'audioCapture' || permission === 'fullscreen') {
      return callback(true);
    }
    callback(true);
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('gop:minimize', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
});

ipcMain.on('gop:toggle-maximize', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});

ipcMain.on('gop:close', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
  app.quit();
});

ipcMain.handle('gop:write-now-playing', async (_event, title) => {
  try {
    const userDir = app.getPath('userData');
    fs.mkdirSync(userDir, { recursive: true });
    const targetPath = path.join(userDir, 'now_playing.txt');
    const tmpPath = path.join(userDir, 'now_playing.tmp');
    const clean = String(title || '').replace(/[\r\n]+/g, ' ').trim();
    fs.writeFileSync(tmpPath, clean, 'utf8');
    fs.renameSync(tmpPath, targetPath);
    return { ok: true, path: targetPath };
  } catch (err) {
    return { ok: false, error: err && err.message ? err.message : String(err) };
  }
});
