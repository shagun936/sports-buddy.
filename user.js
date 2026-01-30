// js/user.js
import { db } from "/firebase.js";
import {
  collection,
  getDocs,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const auth = getAuth();

// 🔒 TEST EXPORT (IMPORTANT)
export const __TEST__ = true;

// ✅ LOAD SPORTS
export async function loadSports() {
  const snap = await getDocs(collection(db, "sports"));
  return snap.docs.map(d => d.data());
}

// ✅ JOIN SPORT (EXPLICIT EXPORT)
export async function joinSport(sport) {
  const user = auth.currentUser;
  if (!user) {
    alert("Please login");
    return;
  }

  await addDoc(collection(db, "joinedSports"), {
    userId: user.uid,
    sportName: sport.name,
    city: sport.city,
    area: sport.area,
    joinedAt: new Date()
  });

  alert("Joined successfully");
}

