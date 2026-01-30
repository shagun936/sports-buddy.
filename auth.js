import { auth, db } from "/firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* =====================
   REGISTER
===================== */
export async function register(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", cred.user.uid), {
    email,
    role: "user"
  });

  window.location.href = "login.html";
}

/* =====================
   LOGIN
===================== */
export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);

  const snap = await getDoc(doc(db, "users", cred.user.uid));
  const role = snap.exists() ? snap.data().role : "user";

  if (role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
}

/* =====================
   REQUIRE ADMIN
===================== */
export function requireAdmin() {
  onAuthStateChanged(auth, async user => {
    if (!user) {
      window.location.href = "login.html";
      return;
    }

    const snap = await getDoc(doc(db, "users", user.uid));
    if (!snap.exists() || snap.data().role !== "admin") {
      window.location.href = "dashboard.html";
    }
  });
}

/* =====================
   LOGOUT ✅ (ONLY ONE auth USED)
===================== */
export function logout() {
  signOut(auth).then(() => {
    window.location.href = "login.html";
  });
}





