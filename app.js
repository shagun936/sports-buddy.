// 🔹 Firebase config (PASTE YOUR OWN CONFIG)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const eventsContainer = document.getElementById("events");

// 🔹 Fetch sports
db.collection("sports").onSnapshot(snapshot => {
  eventsContainer.innerHTML = "";

  snapshot.forEach(doc => {
    const data = doc.data();

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${data.image}" alt="${data.name}">
      <div class="card-content">
        <h3>${data.name}</h3>
        <p>📍 ${data.location}</p>
        <p>🕒 ${data.time}</p>
        <button>Join Event</button>
      </div>
    `;

    eventsContainer.appendChild(card);
  });
});
