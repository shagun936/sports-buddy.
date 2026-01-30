import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAf_CIVfgb5OKlCKxP1TyHEWq44Pd45cGY",
  authDomain: "sports-buddy-42c0a.firebaseapp.com",
  projectId: "sports-buddy-42c0a",
  storageBucket: "sports-buddy-42c0a.appspot.com", // ✅ correct
  messagingSenderId: "654354225412",
  appId: "1:654354225412:web:003308199cd4e023c69851"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
