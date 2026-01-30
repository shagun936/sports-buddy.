import { db } from "/firebase.js";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { logAction } from "/logger.js";
import { logout } from "js/auth.js";

document.getElementById("logoutBtn").onclick = logout;


// LOAD ALL SPORTS (with IDs)
export async function loadAllSports() {
  const snap = await getDocs(collection(db, "sports"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ADD SPORT
export async function addSport(name, city, area) {
  if (!name || !city || !area) {
    alert("All fields required");
    return;
  }

  await addDoc(collection(db, "sports"), {
    name, city, area, createdAt: new Date()
  });

  logAction("ADD_SPORT", name);
  alert("Sport added");
}

// UPDATE SPORT
export async function updateSport(id, name, city, area) {
  if (!name || !city || !area) {
    alert("All fields required");
    return;
  }

  await updateDoc(doc(db, "sports", id), {
    name, city, area
  });

  logAction("UPDATE_SPORT", id);
  alert("Sport updated");
}

// DELETE SPORT
export async function deleteSport(id) {
  if (!confirm("Delete this sport?")) return;

  await deleteDoc(doc(db, "sports", id));
  logAction("DELETE_SPORT", id);
  alert("Sport deleted");
}
