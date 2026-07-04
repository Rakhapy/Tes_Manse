const configuration = {
  PRIMARY_SERVER_URL: 'https://sse-backend23.ptkin.ac.id/backend',
  FIREBASE: {
    apiKey: 'AIzaSyDhARpv2VKNtWTJ3w5AVDJPON6bS9i93EI',
    authDomain: 'sse-um-ptkin.firebaseapp.com',
    projectId: 'sse-um-ptkin',
    storageBucket: 'sse-um-ptkin.appspot.com',
    messagingSenderId: '984741239808',
    appId: '1:984741239808:web:07d8a0c52f0ae2f6408ce5',
    measurementId: 'G-J4RR2TE0SF',
  },
  FIREBASE_SENDER_ID: '984741239808',

  // Jeda waktu agar tombol refresh dapat ditekan.
  REFRESH_BREAK_TIME: 20, // In seconds
  REFRESH_QUESTION_BREAK_TIME: 20, // In seconds

  SIMULATE_DURATION: 60 * 10, // 10 minutes (dalam satuan detik).

  MAX_RECORD_DURATION: 30, // In seconds
};

export default configuration;
