import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  deleteDoc,
  setDoc,
  runTransaction,
  onSnapshot,
  query,
  orderBy,
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

const MAX_TOKENS = 5;

const NAMES = ["Breezy Otter", "Jolly Panda", "Clever Fox", "Sleepy Koala", "Swift Falcon"];
const SLOTS = ["9:00 AM", "9:20 AM", "9:40 AM", "10:00 AM", "10:20 AM"];

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const tokensCol = collection(db, "wait_times_tokens");
const counterRef = doc(db, "wait_times_meta", "counter");

const joinBtn = document.getElementById("join-btn");
const statusMsg = document.getElementById("status-msg");
const queueBody = document.getElementById("queue-body");
const resetLink = document.getElementById("reset-link");

let currentCount = 0;

function randomName() {
  return NAMES[Math.floor(Math.random() * NAMES.length)];
}

function formatJoinedAt(ms) {
  return new Date(ms).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function renderQueue(tokens) {
  if (tokens.length === 0) {
    queueBody.innerHTML = '<tr class="empty-row"><td colspan="4">No one in line yet — be the first!</td></tr>';
    return;
  }
  queueBody.innerHTML = tokens
    .map(
      (t) => `
      <tr>
        <td>#${t.tokenNumber}</td>
        <td>${t.name}</td>
        <td>${formatJoinedAt(t.joinedAt)}</td>
        <td>${t.appointmentTime}</td>
      </tr>`
    )
    .join("");
}

function updateJoinButton() {
  if (currentCount >= MAX_TOKENS) {
    joinBtn.disabled = true;
    joinBtn.textContent = "Queue Full";
    statusMsg.textContent = `All ${MAX_TOKENS} spots for today are taken.`;
    statusMsg.classList.remove("error");
  } else {
    joinBtn.disabled = false;
    joinBtn.textContent = "Join Queue";
    statusMsg.textContent = `${MAX_TOKENS - currentCount} spot${MAX_TOKENS - currentCount === 1 ? "" : "s"} left today.`;
    statusMsg.classList.remove("error");
  }
}

onSnapshot(query(tokensCol, orderBy("tokenNumber", "asc")), (snap) => {
  const tokens = snap.docs.map((d) => d.data());
  currentCount = tokens.length;
  renderQueue(tokens);
  updateJoinButton();
});

joinBtn.addEventListener("click", async () => {
  joinBtn.disabled = true;
  try {
    await runTransaction(db, async (tx) => {
      const counterSnap = await tx.get(counterRef);
      const count = counterSnap.exists() ? counterSnap.data().count : 0;
      if (count >= MAX_TOKENS) {
        throw new Error("FULL");
      }
      const newCount = count + 1;
      tx.set(counterRef, { count: newCount });
      const newTokenRef = doc(tokensCol);
      tx.set(newTokenRef, {
        tokenNumber: newCount,
        name: randomName(),
        joinedAt: Date.now(),
        appointmentTime: SLOTS[newCount - 1],
      });
    });
    statusMsg.classList.remove("error");
  } catch (err) {
    if (err.message === "FULL") {
      statusMsg.textContent = "Sorry, the queue just filled up.";
    } else {
      statusMsg.textContent = "Something went wrong joining the queue. Please try again.";
      console.error(err);
    }
    statusMsg.classList.add("error");
  } finally {
    updateJoinButton();
  }
});

resetLink.addEventListener("click", async (e) => {
  e.preventDefault();
  if (!confirm("Clear the demo queue for everyone?")) return;
  const snap = await getDocs(tokensCol);
  await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)));
  await setDoc(counterRef, { count: 0 });
});
