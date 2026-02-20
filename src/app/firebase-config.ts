// Import Firebase Core
import { initializeApp } from "firebase/app";

// Import Firebase Services yang akan dipakai
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Konfigurasi Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyCMHr08UefPwC80foplYHMFXbC7awCSHbE",
  authDomain: "geo-patrol-kurir.firebaseapp.com",
  projectId: "geo-patrol-kurir",
  storageBucket: "geo-patrol-kurir.firebasestorage.app",
  messagingSenderId: "628920121720",
  appId: "1:628920121720:web:89f1da1d9411e2c3a2708d",
  measurementId: "G-Y7EHEXL6N8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ EXPORT services supaya bisa dipakai di halaman lain
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const storage = getStorage(app);
