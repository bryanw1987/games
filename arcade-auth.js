// arcade-auth.js
// Drop-in Firebase Auth (Google, Apple, Email/Password + seamless Guest/Anonymous)
// with editable display name once signed in, plus Firestore stats & leaderboard tracker.

window.ARCADE_AUTH_VERSION = "v2";

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  increment,
  serverTimestamp,
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdZ5auDDA3El1UReu52GcMv88L7MVjyM4",
  authDomain: "bwtrivia.firebaseapp.com",
  projectId: "bwtrivia",
  storageBucket: "bwtrivia.firebasestorage.app",
  messagingSenderId: "905208729759",
  appId: "1:905208729759:web:07633ff00736c3a387d2aa",
  measurementId: "G-QKW9L9WHMZ"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let currentStats = null;
let authStateSeq = 0;

const authReady = (async () => {
  try {
    await setPersistence(auth, browserLocalPersistence);
  } catch {}
  if (typeof auth.authStateReady === 'function') { try { await auth.authStateReady(); } catch {} }
  return auth;
})();

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isSignedInMember(user = currentUser) {
  return Boolean(user && !user.isAnonymous);
}

function getDisplayName(user = currentUser) {
  if (!user || user.isAnonymous) return "Guest";
  if (currentStats?.displayName) return currentStats.displayName;
  return user.displayName || (user.email ? user.email.split("@")[0] : "Player");
}

function getProviderLabel(user = currentUser) {
  if (!user || user.isAnonymous) return "Guest";
  const pid = user.providerData?.[0]?.providerId || "password";
  if (pid === "google.com") return "Google";
  if (pid === "apple.com") return "Apple";
  return "Email";
}

async function ensureGuestSession() {
  await authReady;
  if (auth.currentUser) return auth.currentUser;
  try {
    const cred = await signInAnonymously(auth);
    return cred.user;
  } catch {
    return null;
  }
}

async function loadUserStats(user, seq = authStateSeq) {
  if (!isSignedInMember(user)) {
    currentStats = null;
    return null;
  }
  const fallbackName = user.displayName || (user.email ? user.email.split("@")[0] : "Player");
  try {
    const ref = doc(db, "arcade_users", user.uid);
    const snap = await getDoc(ref);
    if (seq !== authStateSeq) return currentStats;

    let loaded;
    if (snap.exists()) {
      loaded = snap.data();
      if (!loaded.displayName && fallbackName) {
        loaded.displayName = fallbackName;
      }
    } else {
      loaded = {
        uid: user.uid,
        displayName: fallbackName,
        provider: getProviderLabel(user),
        gamesPlayed: 0,
        wins: 0,
        totalPoints: 0,
        perGame: {},
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      await setDoc(ref, loaded, { merge: true });
      if (seq !== authStateSeq) return currentStats;
    }
    currentStats = loaded;
    return currentStats;
  } catch {
    if (!currentStats) {
      currentStats = {
        uid: user.uid,
        displayName: fallbackName,
        provider: getProviderLabel(user),
        gamesPlayed: 0,
        wins: 0,
        totalPoints: 0,
        perGame: {}
      };
    }
    return currentStats;
  }
}

async function saveDisplayName(newName) {
  await authReady;
  const user = auth.currentUser;
  if (!isSignedInMember(user)) return { ok: false, reason: "guest" };
  const cleaned = String(newName || "").trim().replace(/[<>]/g, "").slice(0, 20);
  if (!cleaned) return { ok: false, reason: "empty" };

  try { await updateProfile(user, { displayName: cleaned }); } catch {}

  try {
    const ref = doc(db, "arcade_users", user.uid);
    await setDoc(ref, {
      uid: user.uid,
      displayName: cleaned,
      provider: getProviderLabel(user),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch {
    return { ok: false, reason: "permission" };
  }

  await loadUserStats(user, authStateSeq);
  renderUI();
  return { ok: true, displayName: cleaned };
}

async function recordGameResult({ gameId = "general", won = false, score = 0 } = {}) {
  await authReady;
  const user = auth.currentUser;
  if (!isSignedInMember(user)) return { saved: false, reason: "guest" };

  const safeGame = String(gameId).toLowerCase().replace(/[^a-z0-9_]/g, "") || "general";
  const pts = Math.max(0, Math.floor(Number(score) || 0));
  const ref = doc(db, "arcade_users", user.uid);

  try {
    await setDoc(ref, {
      uid: user.uid,
      displayName: getDisplayName(user),
      provider: getProviderLabel(user),
      gamesPlayed: increment(1),
      wins: increment(won ? 1 : 0),
      totalPoints: increment(pts),
      [`perGame.${safeGame}.played`]: increment(1),
      [`perGame.${safeGame}.wins`]: increment(won ? 1 : 0),
      [`perGame.${safeGame}.points`]: increment(pts),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch {
    return { saved: false, reason: "permission" };
  }

  await loadUserStats(user, authStateSeq);
  renderUI();
  return { saved: true, stats: currentStats };
}

async function fetchLeaderboard(topN = 10) {
  try {
    const q = query(
      collection(db, "arcade_users"),
      orderBy("wins", "desc"),
      limit(topN)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data());
  } catch {
    return [];
  }
}

// ==================== UI INJECTION ====================
function injectStyles() {
  if (document.getElementById("arcade-auth-styles")) return;
  const style = document.createElement("style");
  style.id = "arcade-auth-styles";
  style.textContent = `
    #aa-fab {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 9500;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 13px;
      border-radius: 999px;
      border: 1.5px solid rgba(255,255,255,0.2);
      background: rgba(15, 23, 42, 0.92);
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 20px rgba(0,0,0,0.35);
      transition: transform 0.12s ease, border-color 0.15s ease;
    }
    #aa-fab:hover { border-color: #6366f1; transform: translateY(-1px); }
    #aa-fab.member { border-color: #22c55e; }
    #aa-modal-bg {
      position: fixed;
      inset: 0;
      z-index: 9800;
      background: rgba(2, 6, 23, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    #aa-modal-bg.hidden { display: none !important; }
    .aa-card {
      width: 100%;
      max-width: 410px;
      max-height: 90vh;
      overflow-y: auto;
      background: #131c31;
      color: #f8fafc;
      border: 1.5px solid rgba(255,255,255,0.14);
      border-radius: 20px;
      padding: 20px;
      box-shadow: 0 24px 60px rgba(0,0,0,0.55);
    }
    .aa-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .aa-title { font-size: 1.15rem; font-weight: 900; }
    .aa-close {
      background: #1c2842; color: #f8fafc; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 10px; padding: 5px 10px; font-weight: 800; cursor: pointer;
    }
    .aa-btn {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.14);
      background: #1c2842;
      color: #f8fafc;
      font-weight: 800;
      font-size: 0.92rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 8px;
    }
    .aa-btn:hover { filter: brightness(1.1); }
    .aa-btn-google { background: #ffffff; color: #0f172a; }
    .aa-btn-apple { background: #000000; color: #ffffff; border-color: rgba(255,255,255,0.28); }
    .aa-btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); border: none; }
    .aa-btn-save { background: linear-gradient(135deg, #16a34a, #22c55e); border: none; color: #052e16; width: auto; margin-top: 0; padding: 10px 14px; }
    .aa-btn-danger { background: rgba(239,68,68,0.18); border-color: #ef4444; color: #fecaca; }
    .aa-input {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.14);
      background: #0f172a;
      color: #f8fafc;
      font-size: 0.92rem;
      margin-top: 8px;
    }
    .aa-name-row { display: flex; gap: 8px; align-items: center; margin-top: 10px; }
    .aa-name-row .aa-input { margin-top: 0; flex: 1; }
    .aa-stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin: 12px 0;
    }
    .aa-stat {
      background: #1c2842;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      padding: 10px 6px;
      text-align: center;
    }
    .aa-stat-val { font-size: 1.25rem; font-weight: 900; color: #facc15; }
    .aa-stat-lbl { font-size: 0.68rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-top: 2px; }
    .aa-msg { font-size: 0.82rem; color: #fca5a5; margin-top: 8px; min-height: 16px; }
    .aa-msg.ok { color: #86efac; }
    .aa-lb-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 7px 10px; border-radius: 10px; background: #1c2842;
      margin-top: 6px; font-size: 0.84rem; font-weight: 700;
    }
    .aa-divider {
      text-align: center; font-size: 0.72rem; color: #94a3b8;
      margin: 12px 0 4px; text-transform: uppercase; letter-spacing: 0.08em;
    }
  `;
  document.head.appendChild(style);
}

let fabBtn = null;
let modalBg = null;

function ensureUI() {
  injectStyles();
  if (!fabBtn) {
    fabBtn = document.createElement("button");
    fabBtn.id = "aa-fab";
    fabBtn.type = "button";
    fabBtn.addEventListener("click", openModal);
    document.body.appendChild(fabBtn);
  }
  if (!modalBg) {
    modalBg = document.createElement("div");
    modalBg.id = "aa-modal-bg";
    modalBg.className = "hidden";
    modalBg.addEventListener("click", (e) => {
      if (e.target === modalBg) modalBg.classList.add("hidden");
    });
    document.body.appendChild(modalBg);
  }
}

function renderUI() {
  ensureUI();
  if (isSignedInMember()) {
    fabBtn.classList.add("member");
    fabBtn.textContent = `👤 ${getDisplayName()} • ${currentStats?.wins || 0}W`;
  } else {
    fabBtn.classList.remove("member");
    fabBtn.textContent = "🔑 Sign In / Stats";
  }
}

async function openModal() {
  ensureUI();
  modalBg.classList.remove("hidden");

  if (isSignedInMember()) {
    const s = currentStats || { gamesPlayed: 0, wins: 0, totalPoints: 0 };
    const curName = getDisplayName();
    modalBg.innerHTML = `
      <div class="aa-card">
        <div class="aa-head">
          <div class="aa-title">👤 ${escapeHtml(curName)}</div>
          <button type="button" class="aa-close" id="aa-close-btn">✕</button>
        </div>
        <div style="font-size:0.8rem; color:#94a3b8;">Signed in with ${escapeHtml(getProviderLabel())}</div>

        <div class="aa-name-row">
          <input type="text" class="aa-input" id="aa-edit-name" value="${escapeHtml(curName)}" maxlength="20" placeholder="Choose display name" />
          <button type="button" class="aa-btn aa-btn-save" id="aa-save-name-btn">Save</button>
        </div>
        <div class="aa-msg" id="aa-name-msg"></div>

        <div class="aa-stats-grid">
          <div class="aa-stat"><div class="aa-stat-val">${s.gamesPlayed || 0}</div><div class="aa-stat-lbl">Played</div></div>
          <div class="aa-stat"><div class="aa-stat-val">${s.wins || 0}</div><div class="aa-stat-lbl">Wins</div></div>
          <div class="aa-stat"><div class="aa-stat-val">${(s.totalPoints || 0).toLocaleString()}</div><div class="aa-stat-lbl">Points</div></div>
        </div>
        <div id="aa-lb-wrap">
          <div style="font-size:0.82rem; font-weight:800; margin-top:6px;">🏆 Top Winners</div>
          <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Loading leaderboard...</div>
        </div>
        <button type="button" class="aa-btn aa-btn-danger" id="aa-signout-btn" style="margin-top:14px;">Sign Out</button>
      </div>
    `;
    modalBg.querySelector("#aa-close-btn").onclick = () => modalBg.classList.add("hidden");
    modalBg.querySelector("#aa-save-name-btn").onclick = async () => {
      const msgEl = modalBg.querySelector("#aa-name-msg");
      const val = modalBg.querySelector("#aa-edit-name").value;
      const res = await saveDisplayName(val);
      if (res.ok) {
        msgEl.className = "aa-msg ok";
        msgEl.textContent = `Display name updated to "${res.displayName}"!`;
        const titleEl = modalBg.querySelector(".aa-title");
        if (titleEl) titleEl.textContent = `👤 ${res.displayName}`;
      } else {
        msgEl.className = "aa-msg";
        msgEl.textContent = res.reason === "permission"
          ? "Could not save name due to Firestore permissions."
          : "Enter a valid display name.";
      }
    };
    modalBg.querySelector("#aa-signout-btn").onclick = async () => {
      await authReady;
      try { await signOut(auth); } catch {}
      currentUser = null;
      currentStats = null;
      renderUI();
      modalBg.classList.add("hidden");
    };
    // Populate signed-in user's Hold'em bankroll
    (async () => {
      const brEl = modalBg.querySelector("#aa-bankroll-val");
      if (!brEl) return;
      let chips = Number(localStorage.getItem("holdem_bankroll") || 0);
      try {
        if (currentUser && typeof getDoc === "function" && typeof doc === "function") {
          const brSnap = await getDoc(doc(db, "holdem_bankrolls", currentUser.uid));
          if (brSnap.exists() && typeof brSnap.data()?.chips === "number") {
            chips = brSnap.data().chips;
          }
        }
      } catch {}
      brEl.textContent = "$" + Number(chips || 0).toLocaleString("en-US");
    })();

    const lb = await fetchLeaderboard(5);
    const wrap = modalBg.querySelector("#aa-lb-wrap");
    if (wrap && !modalBg.querySelector("#aa-full-lb-link")) {
      const link = document.createElement("a");
      link.id = "aa-full-lb-link";
      link.href = "./leaderboard.html";
      link.textContent = "🏆 View Full Leaderboard →";
      link.style.cssText = "display:block;text-align:center;margin-top:10px;font-size:0.82rem;font-weight:700;color:#38bdf8;text-decoration:none;";
      wrap.insertAdjacentElement("afterend", link);
    }
    if (wrap) {
      wrap.innerHTML = `<div style="font-size:0.82rem; font-weight:800; margin-top:6px;">🏆 Top Winners</div>` +
        (lb.length ? lb.map((u, i) => `
          <div class="aa-lb-row">
            <span>${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} ${escapeHtml(u.displayName || "Player")}</span>
            <span>${u.wins || 0}W • ${(u.totalPoints || 0).toLocaleString()} pts</span>
          </div>
        `).join("") : `<div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Leaderboard unavailable or no games recorded yet.</div>`);
    }
    return;
  }

  modalBg.innerHTML = `
    <div class="aa-card">
      <div class="aa-head">
        <div class="aa-title">🔑 Save Your Stats</div>
        <button type="button" class="aa-close" id="aa-close-btn">✕</button>
      </div>
      <p style="font-size:0.85rem; color:#94a3b8; line-height:1.4;">
        Optional! Sign in to pick a display name, track wins &amp; points, and climb the leaderboard—or play as a Guest.
      </p>
      <button type="button" class="aa-btn aa-btn-google" id="aa-google-btn">Continue with Google</button>
      <button type="button" class="aa-btn aa-btn-apple" id="aa-apple-btn">Continue with Apple</button>
      <div class="aa-divider">or use email</div>
      <input type="text" class="aa-input" id="aa-name" placeholder="Display name (for new accounts)" maxlength="20" />
      <input type="email" class="aa-input" id="aa-email" placeholder="Email address" />
      <input type="password" class="aa-input" id="aa-pass" placeholder="Password (6+ characters)" />
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button type="button" class="aa-btn aa-btn-primary" id="aa-email-signin" style="margin-top:0;">Sign In</button>
        <button type="button" class="aa-btn" id="aa-email-signup" style="margin-top:0;">Create Account</button>
      </div>
      <div class="aa-msg" id="aa-msg"></div>
      <button type="button" class="aa-btn" id="aa-guest-btn" style="margin-top:10px; opacity:0.85;">Continue as Guest</button>
    </div>
  `;

  const setMsg = (m) => { const el = modalBg.querySelector("#aa-msg"); if (el) el.textContent = m; };
  modalBg.querySelector("#aa-close-btn").onclick = () => modalBg.classList.add("hidden");
  modalBg.querySelector("#aa-guest-btn").onclick = () => modalBg.classList.add("hidden");

  modalBg.querySelector("#aa-google-btn").onclick = async () => {
    try {
      await authReady;
      await signInWithPopup(auth, new GoogleAuthProvider());
      modalBg.classList.add("hidden");
    } catch (err) { setMsg(escapeHtml(err.message)); }
  };

  modalBg.querySelector("#aa-apple-btn").onclick = async () => {
    try {
      await authReady;
      const provider = new OAuthProvider("apple.com");
      provider.addScope("email");
      provider.addScope("name");
      await signInWithPopup(auth, provider);
      modalBg.classList.add("hidden");
    } catch (err) { setMsg(escapeHtml(err.message)); }
  };

  modalBg.querySelector("#aa-email-signin").onclick = async () => {
    const email = modalBg.querySelector("#aa-email").value.trim();
    const pass = modalBg.querySelector("#aa-pass").value;
    if (!email || !pass) return setMsg("Enter email and password.");
    try {
      await authReady;
      await signInWithEmailAndPassword(auth, email, pass);
      modalBg.classList.add("hidden");
    } catch (err) { setMsg(escapeHtml(err.message)); }
  };

  modalBg.querySelector("#aa-email-signup").onclick = async () => {
    const name = modalBg.querySelector("#aa-name").value.trim();
    const email = modalBg.querySelector("#aa-email").value.trim();
    const pass = modalBg.querySelector("#aa-pass").value;
    if (!email || pass.length < 6) return setMsg("Enter email and a 6+ character password.");
    try {
      await authReady;
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (name) await updateProfile(cred.user, { displayName: name });
      await loadUserStats(cred.user, authStateSeq);
      if (name) await saveDisplayName(name);
      modalBg.classList.add("hidden");
    } catch (err) { setMsg(escapeHtml(err.message)); }
  };
}

onAuthStateChanged(auth, async (user) => {
  const seq = ++authStateSeq;
  await authReady;
  if (seq !== authStateSeq) return;
  currentUser = user;
  if (!isSignedInMember(user)) {
    currentStats = null;
    renderUI();
    return;
  }
  renderUI();
  await loadUserStats(user, seq);
  if (seq === authStateSeq) {
    renderUI();
  }
});

window.ARCADE_AUTH = {
  auth,
  db,
  ready: authReady,
  ensureGuestSession,
  saveDisplayName,
  recordGameResult,
  fetchLeaderboard,
  openModal,
  getUser: () => currentUser,
  isMember: () => isSignedInMember(),
  getDisplayName: () => getDisplayName()
};

renderUI();
