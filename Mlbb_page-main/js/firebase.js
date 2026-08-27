// ============================================================
// FIREBASE INITIALIZATION
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// ============================================================
// FIREBASE CONFIG
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyBGhJnGC1XLZkslKhwjAyk4kGU_uus5p4U",
  authDomain: "web-dev-59e11.firebaseapp.com",
  projectId: "web-dev-59e11",
  storageBucket: "web-dev-59e11.firebasestorage.app",
  messagingSenderId: "151776671872",
  appId: "1:151776671872:web:6a67d9c623873cfe0cce65",
  measurementId: "G-BL7DXLB0XZ"
};


// ============================================================
// INITIALIZE FIREBASE
// ============================================================

const app = initializeApp(firebaseConfig);


// ============================================================
// INITIALIZE AUTH
// ============================================================

const auth = getAuth(app);


// ============================================================
// DEBUG
// ============================================================

console.log("🔥 Firebase initialized");
console.log("Project:", firebaseConfig.projectId);


// ============================================================
// EXPORT
// ============================================================

export { auth };