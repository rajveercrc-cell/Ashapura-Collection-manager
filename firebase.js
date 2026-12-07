
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfxXP8LnFGht6IjpQN8h-pIEs0OcJG5TA",
  authDomain: "bussiness-manager-0.firebaseapp.com",
  projectId: "bussiness-manager-0",
  storageBucket: "bussiness-manager-0.firebasestorage.app",
  messagingSenderId: "157462398625",
  appId: "1:157462398625:web:611fbd882024691c8f92e0",
  measurementId: "G-KWENVSRREG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
