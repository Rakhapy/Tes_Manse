/* eslint-disable no-return-await */
// eslint-disable-next-line import/no-extraneous-dependencies
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ipcRenderer', {
  on(eventName, callback) {
    ipcRenderer.on(eventName, callback);
  },

  send(eventName, ...params) {
    ipcRenderer.send(eventName, ...params);
  },

  removeListener(eventName, ...listener) {
    ipcRenderer.removeListener(eventName, ...listener);
  },

  async invoke(eventName, ...params) {
    return await ipcRenderer.invoke(eventName, ...params);
  },
});
