
import { auth, db } from "./firebase.js";

import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const allowedEmails = [
  "rajveercrc@gmail.com",
  "jagrutichauhan498@gmail.com"
];

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const appArea = document.body;

function showLogin() {
  appArea.innerHTML = `
    <main style="max-width:420px;margin:70px auto;padding:24px;
    font-family:Arial;text-align:center;background:#1b1b1b;color:white;
    border-radius:16px">
      <h1 style="color:#d6b15e">BUSINESS MANAGER</h1>
      <p>ASHAPURA COLLECTION</p>
      <p>Sign in with an approved family Google account.</p>
      <button id="login" style="padding:14px 22px;border:0;
      border-radius:8px;background:#d6b15e;font-weight:bold">
        Continue with Google
      </button>
      <p id="message" style="color:#ffaaaa"></p>
    </main>`;
    
  document.getElementById("login").onclick = async () => {
    const message = document.getElementById("message");
    message.textContent = "Opening Google sign-in...";
    try {
      const result = await signInWithPopup(auth, provider);
      if (!allowedEmails.includes(result.user.email?.toLowerCase())) {
        await signOut(auth);
        message.textContent = "This Google account is not approved.";
      }
    } catch (error) {
      message.textContent = error.message;
    }
  };
}

onAuthStateChanged(auth, async (user) => {
  if (!user || !allowedEmails.includes(user.email?.toLowerCase())) {
    showLogin();
    return;
  }

  appArea.innerHTML = `
    <main style="max-width:420px;margin:70px auto;padding:24px;
    font-family:Arial;text-align:center;background:#1b1b1b;color:white;
    border-radius:16px">
      <h1 style="color:#d6b15e">BUSINESS MANAGER</h1>
      <p>Welcome, ${user.displayName || user.email}</p>
      <p>Signed in as ${user.email}</p>
      <p>Google sign-in successful.</p>
      <button id="logout" style="padding:12px 20px">Sign out</button>
    </main>`;

  document.getElementById("logout").onclick = () => signOut(auth);
});
