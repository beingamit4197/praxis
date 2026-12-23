const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'AIzaSyC-2bEIqTGJ4rywos5KGID4pFw_GgX4saw',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || 'praxis-learning-4197.firebaseapp.com',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'praxis-learning-4197',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || 'praxis-learning-4197.firebasestorage.app',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '1050709920380',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || '1:1050709920380:web:4888878b0999a1913657f9',
};

export default firebaseConfig;
