/* eslint-disable */
const electron = require('electron');
// Module to control application life.
const { shell, app, BrowserWindow, globalShortcut, screen, ipcMain } = electron;
// Module to create native browser window.

const psList = require('ps-list');
const path = require('path');
const Promise = require('bluebird');
const isDev = require('electron-is-dev');

const { setup: setupPushReceiver } = require('electron-push-receiver');

const exec = require('child_process').exec;

function execute(command, callback) {
  exec(command, (error, stdout, stderr) => {
    callback(stdout);
  });
}

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow;

function createWindow() {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    autoHideMenuBar: true, 
    fullscreen: true,
    kiosk: true,
    focusable: true,
    minimizable: true,
    acceptFirstMouse: true,
    frame: false,
    webPreferences: {
      preload: __dirname + '/preload.js',
    },
  });
  mainWindow.setAlwaysOnTop(true);
  mainWindow.setMinimizable(false);
  mainWindow.setContentProtection(true);
  mainWindow.setMenuBarVisibility(true);

  // and load the index.html of the app.
  mainWindow.loadURL(
    'https://cbt-omi.kemenag.go.id/login/',
     {userAgent: 'cbt-2025-omi-dekstop'}
  );
  // mainWindow.show();

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();

  ipcMain.handle('runFocusTrue', async (event) => {
    mainWindow.setFocusable(true);
    mainWindow.show();
  });

 

  mainWindow.on('show', function () {
    mainWindow.focus();
  });

  // Emitted when the window is closed.
  mainWindow.on('closed', function () {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    mainWindow = null;
    globalShortcut.unregisterAll();
  });

  // Call it before 'did-finish-load' with mainWindow a reference to your window
  setupPushReceiver(mainWindow.webContents);
}

shell.openPath(process.resourcesPath + '/extraResources/process.bat');

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.disableHardwareAcceleration();
app.on('ready', function () {
  // call the function

  let executeBasedOnPlatform;
  if (process.platform == 'win32') {
    executeBasedOnPlatform = 'DisplaySwitch.exe /extend';
  }
  
  const handleRunLogoutPaksa = () => {
    ipcMain.handle('runLogoutPaksa', async (event) => {
      const displays = screen.getAllDisplays();
    
      const processes = await psList();

      const blacklistedProcesses = {
        win32: [
          /Zoom.exe/i,
          /Discord.exe/i,
          /AnyDesk.exe/i,
          /msedge.exe/i,
          /firefox.exe/i,
          /chrome.exe/i,
          /Teams.exe/i,
          /Opera.exe/i,
          /Chromium.exe/i,
          /Skype.exe/i,
          /TeamViewer.exe/i,
        ],
        darwin: [
          //
        ],
        linux: [
          /zoom/i,
          /discord/i,
          /skype/i,
          /chrome/i,
          /chromium/i,
          /firefox/i,
          /anydesk/i,
          /teamviewer/i,
          /opera/i,
          /msedge/i,
        ],
      };

      if (['win32', 'darwin', 'linux'].includes(process.platform)) {
        const runBlacklistedApp = processes
          .map((process) => process.name)
          .some((name) =>
            blacklistedProcesses[process.platform].some((regex) =>
              regex.test(name)
            )
          );

        if (runBlacklistedApp) {
          return Promise.resolve({
            title: 'Peringatan',
            subtitle:
              'Tidak boleh membuka software browser atau video conference.',
          });
        }
      }

      return Promise.resolve();

    });
  }

  if (process.platform == 'darwin') {
    handleRunLogoutPaksa();
  } else {
    execute(executeBasedOnPlatform, () => handleRunLogoutPaksa());
  }

  ipcMain.handle('runForceQuit', async (event) => {
    mainWindow = null;
    globalShortcut.unregisterAll();
    app.quit();
  });

  setTimeout(() => {
    createWindow();
  }, 10000);
});

// Quit when all windows are closed.
app.on('window-all-closed', function () {
  globalShortcut.unregisterAll();
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', function () {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (mainWindow === null) {
    createWindow();
  }
});

app.on('browser-window-focus', () => {

});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
