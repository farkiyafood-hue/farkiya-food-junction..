
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7cKcRSvi1YAGp6pMm2M4Wqbf_Ojk19Mw",
  authDomain: "farkiya-food-junction-d499e.firebaseapp.com",
  projectId: "farkiya-food-junction-d499e",
  storageBucket: "farkiya-food-junction-d499e.firebasestorage.app",
  messagingSenderId: "784946303514",
  appId: "1:784946303514:web:b8ff4a348645b912d237a3",
  measurementId: "G-9YRRN512Y9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

