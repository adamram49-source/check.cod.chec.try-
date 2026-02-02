// 🔹 Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// 🔹 Firebase config (שלך)
const firebaseConfig = {
  apiKey: "AIzaSyAMp5-wqinWTl4z0ms6bmnXgm9EvqPcbug",
  authDomain: "mytwoplayergame.firebaseapp.com",
  projectId: "mytwoplayergame",
  storageBucket: "mytwoplayergame.firebasestorage.app",
  messagingSenderId: "1003705475156",
  appId: "1:1003705475156:web:0d56aeef31623413238dc1"
};

// 🔹 Init
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 🔹 Elements
const createBtn = document.getElementById("createGameBtn");
const joinBtn = document.getElementById("joinGameBtn");
const joinInput = document.getElementById("joinCodeInput");
const status = document.getElementById("status");

// 🔹 Helpers
function generateCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// 🔹 Create game
createBtn.onclick = async () => {
  const code = generateCode();
  status.innerText = "יוצר משחק...";

  try {
    await set(ref(db, "games/" + code), {
      createdAt: Date.now(),
      locked: false,
      players: {
        host: true
      }
    });

    status.innerText = "קוד המשחק שלך: " + code;
    alert("המשחק נוצר! הקוד: " + code);

  } catch (err) {
    console.error(err);
    alert("שגיאה ביצירת משחק");
  }
};

// 🔹 Join game
joinBtn.onclick = async () => {
  const code = joinInput.value.trim().toUpperCase();
  if (!code) return alert("הכנס קוד");

  status.innerText = "בודק משחק...";

  try {
    const snapshot = await get(ref(db, "games/" + code));

    if (!snapshot.exists()) {
      alert("המשחק לא קיים");
      status.innerText = "";
      return;
    }

    const game = snapshot.val();

    if (game.locked) {
      alert("המשחק כבר נעול");
      return;
    }

    await set(ref(db, "games/" + code + "/players/guest"), true);
    await set(ref(db, "games/" + code + "/locked"), true);

    alert("הצטרפת למשחק!");
    status.innerText = "מחובר למשחק: " + code;

  } catch (err) {
    console.error(err);
    alert("שגיאה בהצטרפות");
  }
};
