const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    minimize: () => ipcRenderer.send('window-minimize'),
    maximize: () => ipcRenderer.send('window-maximize'),
    close: () => ipcRenderer.send('window-close'),
    onMaximized: (callback) => ipcRenderer.on('window-maximized', callback),
    onUnmaximized: (callback) => ipcRenderer.on('window-unmaximized', callback),
    sendNotification: (title, body) => ipcRenderer.send('send-notification', { title, body }),
    toggleWidget: (side, show) => ipcRenderer.send('toggle-widget', { side, show }),
    updateTray: (data) => ipcRenderer.send('update-tray', data),
    requestWidgetData: (side) => ipcRenderer.send('request-widget-data', side),
    onWidgetUpdate: (callback) => ipcRenderer.on('widget-update', (event, data) => callback(data)),
    setAlwaysOnTop: (side, state) => ipcRenderer.send('set-always-on-top', { side, state }),
    onGetWidgetData: (callback) => ipcRenderer.on('get-widget-data', (event, side) => callback(side)),
    sendToWidget: (side, data) => ipcRenderer.send('send-to-widget', { side, data }),
    saveWidgetColor: (side, index) => ipcRenderer.send('save-widget-color', { side, index }),
    resetWidgetSettings: () => ipcRenderer.send('reset-widget-settings'),
    print: () => ipcRenderer.send('print-window'),
    printHTML: (html) => ipcRenderer.send('print-html', html),
    actualQuit: () => ipcRenderer.send('actual-quit'),
    minimizeToTray: () => ipcRenderer.send('minimize-to-tray'),
    on: (channel, callback) => ipcRenderer.on(channel, (event, ...args) => callback(...args))
});
