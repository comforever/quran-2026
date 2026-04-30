const { app, BrowserWindow, ipcMain, Tray, Menu, Notification, screen, dialog, powerMonitor } = require('electron');
const path = require('path');
const fs = require('fs');

// منع تشغيل أكثر من نسخة من البرنامج
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
} else {
    app.on('second-instance', (event, commandLine, workingDirectory) => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.show();
            mainWindow.focus();
            dialog.showMessageBoxSync(mainWindow, {
                type: 'info',
                title: 'المصحف الشامل 2026',
                message: 'البرنامج يعمل بالفعل. يمكنك العثور عليه في شريط المهام بجانب الساعة.',
                buttons: ['موافق']
            });
        }
    });

    let mainWindow;
    let splashWindow;
    let tray;
    let rightWidget;
    let leftWidget;
    app.isQuitting = false;
    const settingsPath = path.join(app.getPath('userData'), 'widget-settings.json');
    let settings = {
        right: { show: false, x: null, y: null, pinned: true, colorIndex: 0 },
        left: { show: false, x: null, y: null, pinned: true, colorIndex: 0 }
    };

    function loadSettings() {
        if (fs.existsSync(settingsPath)) {
            try { settings = JSON.parse(fs.readFileSync(settingsPath)); } catch (e) { console.error(e); }
        }
    }

function saveSettings() {
  try { fs.writeFileSync(settingsPath, JSON.stringify(settings)); } catch (e) { console.error(e); }
}

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 600,
    height: 400,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    center: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  splashWindow.loadFile('splash.html');
  splashWindow.on('closed', () => { splashWindow = null; });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    icon: path.join(__dirname, 'icon.png'),
    show: false, // Hide initially
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    frame: false,
    autoHideMenuBar: true
  });

  mainWindow.loadFile('Index.html');
  
  mainWindow.once('ready-to-show', () => {
    if (splashWindow) {
      splashWindow.close();
    }
    mainWindow.maximize();
    mainWindow.show();
  });

  mainWindow.on('maximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('window-maximized');
  });

  mainWindow.on('unmaximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('window-unmaximized');
  });

  mainWindow.on('close', (e) => {
    if (!app.isQuitting) {
      e.preventDefault();
      mainWindow.webContents.send('show-exit-modal');
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createTray() {
  tray = new Tray(path.join(__dirname, 'icon.png'));
  const contextMenu = Menu.buildFromTemplate([
    { label: 'المصحف الشامل 2026', enabled: false },
    { type: 'separator' },
    { label: 'فتح التطبيق', click: () => { if(mainWindow) { mainWindow.show(); mainWindow.focus(); } else createWindow(); } },
    { label: 'إظهار الويدجت الأيمن', type: 'checkbox', checked: false, click: (item) => toggleWidget('right', item.checked) },
    { label: 'إظهار الويدجت الأيسر', type: 'checkbox', checked: false, click: (item) => toggleWidget('left', item.checked) },
    { type: 'separator' },
    { label: 'خروج', click: () => {
        if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
            mainWindow.webContents.send('show-exit-modal');
        } else {
            createWindow();
            mainWindow.webContents.on('did-finish-load', () => {
                mainWindow.webContents.send('show-exit-modal');
            });
        }
    } }
  ]);
  tray.setToolTip('المصحف الشامل 2026');
  updateTrayMenu();
}

function updateTrayMenu() {
    if (!tray) return;
    const contextMenu = Menu.buildFromTemplate([
        { label: 'المصحف الشامل 2026', enabled: false },
        { type: 'separator' },
        { label: 'فتح التطبيق', click: () => { if(mainWindow) { mainWindow.show(); mainWindow.focus(); } else createWindow(); } },
        { label: 'إظهار الويدجت الأيمن', type: 'checkbox', checked: settings.right.show, click: (item) => toggleWidget('right', item.checked) },
        { label: 'إظهار الويدجت الأيسر', type: 'checkbox', checked: settings.left.show, click: (item) => toggleWidget('left', item.checked) },
        { type: 'separator' },
        { label: 'خروج', click: () => {
            if (mainWindow) {
                mainWindow.show();
                mainWindow.focus();
                mainWindow.webContents.send('show-exit-modal');
            } else {
                createWindow();
                mainWindow.webContents.on('did-finish-load', () => {
                    mainWindow.webContents.send('show-exit-modal');
                });
            }
        } }
    ]);
    tray.setContextMenu(contextMenu);
}

function toggleWidget(side, show) {
  settings[side].show = show;
  saveSettings();

  if (side === 'right') {
    if (show) {
      if (!rightWidget || rightWidget.isDestroyed()) {
        const { width, height } = screen.getPrimaryDisplay().workAreaSize;
        rightWidget = new BrowserWindow({
          width: 250, height: 350, 
          x: settings.right.x || (width - 270), 
          y: settings.right.y || 100,
          frame: false, transparent: true, alwaysOnTop: settings.right.pinned, skipTaskbar: true,
          webPreferences: { preload: path.join(__dirname, 'preload.js') }
        });
        rightWidget.loadFile('widgets.html', { query: { side: 'right', color: settings.right.colorIndex, pin: settings.right.pinned } });
        setupWidgetPositionSync(rightWidget, 'right');
        rightWidget.on('closed', () => { 
            rightWidget = null; 
            settings.right.show = false;
            saveSettings();
            if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('widget-status-changed', { side: 'right', show: false });
            updateTrayMenu();
        });
      } else {
        rightWidget.show();
      }
    } else if (rightWidget && !rightWidget.isDestroyed()) {
      rightWidget.hide();
    }
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('widget-status-changed', { side: 'right', show: show });
    updateTrayMenu();
  } else if (side === 'left') {
    if (show) {
      if (!leftWidget || leftWidget.isDestroyed()) {
        leftWidget = new BrowserWindow({
          width: 250, height: 350, 
          x: settings.left.x || 20, 
          y: settings.left.y || 100,
          frame: false, transparent: true, alwaysOnTop: settings.left.pinned, skipTaskbar: true,
          webPreferences: { preload: path.join(__dirname, 'preload.js') }
        });
        leftWidget.loadFile('widgets.html', { query: { side: 'left', color: settings.left.colorIndex, pin: settings.left.pinned } });
        setupWidgetPositionSync(leftWidget, 'left');
        leftWidget.on('closed', () => { 
            leftWidget = null; 
            settings.left.show = false;
            saveSettings();
            if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('widget-status-changed', { side: 'left', show: false });
            updateTrayMenu();
        });
      } else {
        leftWidget.show();
      }
    } else if (leftWidget && !leftWidget.isDestroyed()) {
      leftWidget.hide();
    }
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('widget-status-changed', { side: 'left', show: show });
    updateTrayMenu();
  }
}

function setupWidgetPositionSync(win, side) {
    win.on('moved', () => {
        const bounds = win.getBounds();
        settings[side].x = bounds.x; settings[side].y = bounds.y;
        saveSettings();
    });
    win.on('close', () => {
        const bounds = win.getBounds();
        settings[side].x = bounds.x; settings[side].y = bounds.y;
        saveSettings();
    });
}

// IPC Listeners
ipcMain.on('window-minimize', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win && !win.isDestroyed()) win.minimize();
});

ipcMain.on('window-maximize', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win && !win.isDestroyed()) {
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  }
});

ipcMain.on('window-close', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win && !win.isDestroyed()) {
      if (win === mainWindow) {
          if (!app.isQuitting) {
              mainWindow.webContents.send('show-exit-modal');
          } else {
              win.close();
          }
      } else {
          win.close();
      }
  }
});

ipcMain.on('actual-quit', () => {
    app.isQuitting = true;
    app.quit();
});

ipcMain.on('minimize-to-tray', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.hide();
    }
});

let lastNotification = null;
ipcMain.on('send-notification', (event, { title, body }) => {
  if (lastNotification) {
    lastNotification.close();
  }
  lastNotification = new Notification({ 
    title, 
    body, 
    icon: path.join(__dirname, 'icon.png'),
    silent: false 
  });
  lastNotification.on('click', () => {
      if (mainWindow) {
          if (mainWindow.isMinimized()) mainWindow.restore();
          mainWindow.show();
          mainWindow.focus();
      }
  });
  lastNotification.show();
});

ipcMain.on('toggle-widget', (event, { side, show }) => {
  toggleWidget(side, show);
});

ipcMain.on('print-window', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win && !win.isDestroyed()) {
    win.webContents.print({ silent: false, printBackground: true, deviceName: '' });
  }
});

ipcMain.on('print-html', (event, html) => {
  const tempHtmlPath = path.join(app.getPath('temp'), `print_${Date.now()}.html`);
  const tempPdfPath = path.join(app.getPath('temp'), `print_${Date.now()}.pdf`);
  
  try {
    fs.writeFileSync(tempHtmlPath, html);
    const workerWin = new BrowserWindow({
      show: false,
      webPreferences: { nodeIntegration: false, contextIsolation: true }
    });
    
    workerWin.loadFile(tempHtmlPath);
    
    workerWin.webContents.on('did-finish-load', () => {
      setTimeout(() => {
        workerWin.webContents.printToPDF({
          printBackground: true,
          margins: { top: 0, bottom: 0, left: 0, right: 0 },
          pageSize: 'A4'
        }).then(data => {
          fs.writeFileSync(tempPdfPath, data);
          workerWin.close();
          
          const previewWin = new BrowserWindow({
            width: 1000,
            height: 800,
            title: 'معاينة الطباعة - المصحف الشامل',
            webPreferences: {
              nodeIntegration: false,
              contextIsolation: true,
              plugins: true // تفعيل قارئ PDF المدمج
            }
          });
          previewWin.setMenuBarVisibility(false);
          // تحميل الـ PDF في النافذة الجديدة
          previewWin.loadFile(tempPdfPath);
          
          previewWin.on('close', () => {
            try { fs.unlinkSync(tempHtmlPath); fs.unlinkSync(tempPdfPath); } catch (e) {}
          });
        }).catch(err => {
          console.error('PDF Generation Error:', err);
          workerWin.close();
        });
      }, 1500);
    });
  } catch (err) {
    console.error('Print Error:', err);
  }
});

ipcMain.on('update-tray', (event, data) => {
    // Update tray menu with prayer times or other info if needed
});

ipcMain.on('request-widget-data', (event, side) => {
    if (side === 'open-main') {
        if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
        } else {
            createWindow();
        }
        return;
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('get-widget-data', side);
    }
});

ipcMain.on('send-to-widget', (event, { side, data }) => {
    if (side === 'right' && rightWidget && !rightWidget.isDestroyed()) {
        rightWidget.webContents.send('widget-update', data);
    } else if (side === 'left' && leftWidget && !leftWidget.isDestroyed()) {
        leftWidget.webContents.send('widget-update', data);
    }
});

ipcMain.on('set-always-on-top', (event, { side, state }) => {
    settings[side].pinned = state;
    saveSettings();
    if (side === 'right' && rightWidget && !rightWidget.isDestroyed()) rightWidget.setAlwaysOnTop(state);
    else if (side === 'left' && leftWidget && !leftWidget.isDestroyed()) leftWidget.setAlwaysOnTop(state);
});

ipcMain.on('save-widget-color', (event, { side, index }) => {
    settings[side].colorIndex = index;
    saveSettings();
});

ipcMain.on('save-widget-position', (event, { side, x, y }) => {
    settings[side].x = x;
    settings[side].y = y;
    saveSettings();
});

ipcMain.on('reset-widget-settings', (event) => {
    settings = {
        right: { show: false, x: null, y: null, pinned: true, colorIndex: 0 },
        left: { show: false, x: null, y: null, pinned: true, colorIndex: 0 }
    };
    saveSettings();
});

app.whenReady().then(() => {
  loadSettings();
  createSplashWindow();
  createWindow();
  createTray();

  //Restore widgets if they were open
  if(settings.right.show) toggleWidget('right', true);
  if(settings.left.show) toggleWidget('left', true);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });

  // معالجة استيقاظ الجهاز من وضع السكون لضمان دقة المواعيد والمنبهات
  powerMonitor.on('resume', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('system-resume');
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
}

