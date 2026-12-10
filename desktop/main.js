// Desktop version: an Electron window around the built game (the "game" folder next to this file).
// The game is served from a tiny local web server on this computer only (127.0.0.1), on a fixed
// port, so saves (kept by the browser part of Electron) are still there next time.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { startServer } = require('./server.js');

// sound and the credits clips may start without a click first
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

app.whenReady().then(async () => {
  if (process.platform === 'darwin') {
    // Mac: a small menu so Cmd+Q, Cmd+H and full screen (Ctrl+Cmd+F) work as usual
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'Grand Theft Love', submenu: [{ role: 'hide' }, { role: 'hideOthers' }, { type: 'separator' }, { role: 'quit', label: 'Quit Grand Theft Love' }] },
      { label: 'View', submenu: [{ role: 'togglefullscreen' }] },
      { role: 'windowMenu' },
    ]));
  } else {
    Menu.setApplicationMenu(null);
  }
  const port = await startServer(path.join(__dirname, 'game'));
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 640,
    minHeight: 400,
    title: 'Grand Theft Love',
    backgroundColor: '#0b0712',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  // F11 = full screen on / off
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    }
  });
  win.loadURL(`http://127.0.0.1:${port}/`);
});

app.on('window-all-closed', () => app.quit());
