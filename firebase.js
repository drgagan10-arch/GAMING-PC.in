// Public Firebase module: Firestore + App Check only. No login code, no admin code, no Storage, no Analytics.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaV3Provider } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js";
import {
  getFirestore, collection, addDoc, getDocs, query, where, serverTimestamp, onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBadOsRqciXh05K92md-5LBx9cvBRW1hik",
  authDomain: "sssss-216b4.firebaseapp.com",
  projectId: "sssss-216b4",
  storageBucket: "sssss-216b4.firebasestorage.app",
  messagingSenderId: "514182002956",
  appId: "1:514182002956:web:dd436adf06d4228a53b129"
};

// Paste your reCAPTCHA v3 site key here (setup step F). Safe to be public.
const RECAPTCHA_SITE_KEY = "YOUR_RECAPTCHA_SITE_KEY";

export const app = initializeApp(firebaseConfig);

if (!RECAPTCHA_SITE_KEY.startsWith("YOUR_")) {
  try {
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY), isTokenAutoRefreshEnabled: true });
  } catch (e) { console.warn("App Check not started:", e); }
}

export const db = getFirestore(app);
export { collection, addDoc, getDocs, query, where, serverTimestamp, onSnapshot };
