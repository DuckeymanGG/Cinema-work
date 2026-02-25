// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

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
export const auth = getAuth(app);
export const db = getFirestore(app);
