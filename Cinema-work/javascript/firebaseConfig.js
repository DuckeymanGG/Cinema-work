// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEMR_SJFHUAnq30-EsPXcsuYHkwhKIW1g",
  authDomain: "cinema-work.firebaseapp.com",
  projectId: "cinema-work",
  storageBucket: "cinema-work.firebasestorage.app",
  messagingSenderId: "1097697991618",
  appId: "1:1097697991618:web:6a9884e24e2eaa0c3bd45b",
  measurementId: "G-1740PH48QK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
