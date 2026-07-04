importScripts("https://www.gstatic.com/firebasejs/8.6.7/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.6.7/firebase-messaging.js");

var firebaseConfig = {
  apiKey: "AIzaSyCRyguSlmK8dNOfW4x5eh8EjT5AUkq8RFY",
  authDomain: "cbt-2021.firebaseapp.com",
  projectId: "cbt-2021",
  storageBucket: "cbt-2021.appspot.com",
  messagingSenderId: "1079711360144",
  appId: "1:1079711360144:web:74c9679363d0b5e0ea6415",
  measurementId: "G-NZF2ENH90Q",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
  const promiseChain = clients
    .matchAll({
      type: "window",
      includeUncontrolled: true,
    })
    .then((windowClients) => {
      for (let i = 0; i < windowClients.length; i++) {
        const windowClient = windowClients[i];
        windowClient.postMessage(payload);
      }
    });
  return promiseChain;
});
