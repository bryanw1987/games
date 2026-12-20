function renderGameIcon(g) {
  if (g && typeof g.icon === "string" && /\.(png|jpe?g|webp|svg)$/i.test(g.icon)) {
    return '<img src="./' + g.icon + '" alt="' + g.name + '" style="width:32px;height:32px;object-fit:contain;border-radius:8px;display:block;" />';
  }
  return g.icon;
}
window.GM_MENU_VERSION = "v10";
// games-menu.js — Shared game list + floating Home/Active/Games bar + Host Join Approval + Live Heartbeat + Auto-Join + Leave Cleanup
window.PARTY_GAMES = [
  {
    name: "TriviaPulse",
    file: "triviapulse.html",
    icon: "⚡",
    players: "2+ Players",
    desc: "Fast-paced live multiplayer trivia with 6 built-in packs and speed scoring."
  },
  {
    name: "SketchBluff",
    file: "draw_and_bluff.html",
    icon: "🎨",
    players: "2+ Players",
    desc: "Draw weird prompts, write fake answers, and fool your friends."
  },
  {
    name: "ClosestBid",
    file: "bidblitz.html",
    icon: "🏷️",
    players: "2+ Players",
    desc: "Guess the price — closest without going over wins! First to 3."
  },
  {
    name: "CrimeDoku",
    file: "crimedoku.html",
    icon: "assets/crimedoku-icon.png",
    players: "1+ Players",
    desc: "Randomized 6×6 Murder Sudoku with unique solutions, dynamic clues, pencil notes, and live rooms."
  ,
    comingSoon: true,
    disabled: true
  },
  {
    name: "CritterDoku",
    file: "critterdoku.html",
    icon: "🦊",
    players: "1+ Players",
    desc: "Cat-free color-zone logic puzzles with no-touching rules, 6 critter packs, and multiplayer races."
  },
  {
    name: "BluffLine",
    file: "bluffline.html",
    icon: "🤥",
    players: "2+ Players",
    desc: "Fibbage-style bluffing game: write believable lies for weird facts and spot the truth.",
    badge: "Party",
    accent: "#f59e0b"
  },
  {
    name: "QuipClash",
    file: "quipclash.html",
    icon: "😂",
    players: "3+ Players",
    desc: "Head-to-head comedy battle: write your funniest answer and let the room vote.",
    badge: "Party",
    accent: "#38bdf8"
  },
  {
    name: "Jaimie's Dice",
    file: "jaimiesdice.html",
    icon: "assets/jaimiesdice-icon.jpeg",
    
    players: "2+ Players",
    desc: "Roll to build turn points and bank to keep them. Roll a 1 and you scratch!"
  },
  {
    name: "DialIn",
    file: "dialin.html",
    icon: "🎚️",
    players: "2–10 Players",
    desc: "Give a clue on the spectrum and slide your dial closest to the secret target."
  },
  {
    name: "PsychOut",
    file: "psychout.html",
    icon: "😜",
    players: "2+ Players",
    desc: "Hilarious personalized prompts starring your friends' usernames."
  },
  {
    name: "BluffDash",
    file: "bluffdash.html",
    icon: "📖",
    players: "2+ Players",
    desc: "Make up definitions for bizarre real words, laws, acronyms & people."
  },
  {
    name: "WireTap",
    file: "wiretap.html",
    icon: "💣",
    players: "3+ Players",
    desc: "Co-op bomb defusal! 1 Defuser, 2+ Experts with split manuals."
  },
  {
    name: "OverUnder",
    file: "overunder.html",
    icon: "📊",
    players: "2+ Players",
    desc: "Guess the % on 110 surprising facts while everyone bets Higher or Lower."
  },
  {
    name: "DropFour",
    file: "dropfour.html",
    icon: "🔴",
    players: "2–8 Players",
    desc: "Connect 4 for 2–8 players with unique colors and an auto-expanding board."
  },
  {
    name: "AppleClash",
    file: "appleclash.html",
    icon: "🍏",
    players: "3+ Players",
    desc: "Match hilarious Red Cards to the Judge's Green Prompt — 650 built-in cards."
  },
  {
    name: "Liar's Bluff",
    file: "liarsbluff.html",
    icon: "🎲",
    players: "2–10 Players",
    desc: "Bluff on hidden dice, raise the table bid, and call Liar! Last cup standing wins."
  },
  {
    name: "WildStack",
    file: "wildstack.html",
    icon: "🃏",
    players: "2–8 Players",
    desc: "UNO-style card matching with +2/+4 stacking and live Catch penalties."
  },
  {
    name: "RiskRoll",
    file: "riskroll.html",
    icon: "🔥",
    players: "2–8 Players",
    desc: "Push-your-luck Farkle 10,000 dice game with Hot Dice & Final Round."
  },
  {
    name: "Tic Tac Champions",
    file: "tictacchampions.html",
    icon: "❌",
    players: "2–16 Players",
    desc: "Knockout Tic-Tac-Toe bracket tournament (Best of 1/3/5 + Infinity Mode)."
  },
  {
    name: "DoodleChain",
    file: "doodlechain.html",
    icon: "🔗",
    players: "3–8 Players",
    desc: "Telestrations-style draw & guess telephone with 120+ prompts and Weird Combos."
  },
  {
    name: "DerbyDash",
    file: "derbydash.html",
    icon: "🏁",
    players: "2–10 Players",
    desc: "Live mascot racing! Bet your 3 tokens before the leader hits the lock line."
  },
  {
    name: "SpinWord",
    file: "spinword.html",
    icon: "🎡",
    players: "2–8 Players",
    desc: "Spin the wheel, guess letters, buy vowels, and solve 80+ puzzles before Bankrupt."
  },
  {
    name: "Euchre",
    file: "euchre.html",
    icon: "♠️",
    players: "4 Players (2v2)",
    desc: "Classic 4-player 2v2 Euchre with Right & Left Bowers, Going Alone & optional bots."
  },
  {
    name: "Texas Hold'em",
    file: "holdem.html",
    icon: "♠️",
    players: "2–8 Players",
    desc: "Drop-in poker tables with $100,000 chip stacks! Join or leave any open table anytime."
  },
  {
    name: "BingoBash",
    file: "bingobash.html",
    icon: "🎱",
    players: "2–20 Players",
    desc: "Live multiplayer Bingo with auto-caller, 4 win patterns, voice announcements & verified cards."
  },
  {
    name: "FleetStrike",
    file: "fleetstrike.html",
    icon: "🚢",
    players: "1–2 Players",
    desc: "Classic Battleship! Deploy your fleet, hunt enemy ships 1v1 or solo vs. Admiral Bot."
  },
  {
    name: "FlipMatch",
    file: "flipmatch.html",
    icon: "🧠",
    players: "1–6 Players",
    desc: "Live multiplayer memory matching! Flip tiles to find pairs and earn bonus turns."
  }
];

(function initGamesMenu() {
  const path = window.location.pathname;
  const currentFile = (path.split("/").pop() || "index.html").toLowerCase();

  // 1. Inject styles
  const style = document.createElement("style");
  style.textContent = `
    #gm-bar {
      position: fixed; bottom: 20px; right: 20px; z-index: 9998;
      display: flex; align-items: center; gap: 8px;
      font-family: system-ui, sans-serif;
    }
    .gm-btn {
      border: none; border-radius: 999px; padding: 11px 16px;
      font-family: inherit; font-weight: 700; font-size: 14px;
      cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.35);
      display: flex; align-items: center; gap: 6px;
      text-decoration: none; color: #fff; transition: transform 0.15s;
    }
    .gm-btn:hover { transform: scale(1.05); }
    #gm-home { background: #1e293b; border: 1px solid rgba(255,255,255,0.18); }
    #gm-active { background: #065f46; border: 1px solid rgba(34,197,94,0.45); }
    #gm-fab { background: linear-gradient(135deg, #6366f1, #ec4899); }

    #gm-overlay {
      position: fixed; inset: 0; z-index: 9999; display: none;
      background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(6px);
      align-items: center; justify-content: center; padding: 16px;
      font-family: system-ui, sans-serif;
    }
    #gm-overlay.open { display: flex; }
    #gm-modal {
      background: #1e293b; color: #f8fafc; width: 100%; max-width: 440px;
      max-height: 85vh; overflow-y: auto;
      border-radius: 20px; padding: 24px; border: 1px solid rgba(255,255,255,0.12);
      box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    }
    .gm-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .gm-header h2 { margin: 0; font-size: 20px; }
    .gm-close { background: none; border: none; color: #94a3b8; font-size: 24px; cursor: pointer; }
    .gm-list { display: flex; flex-direction: column; gap: 10px; }
    .gm-card {
      display: flex; align-items: center; gap: 14px; padding: 13px;
      border-radius: 14px; background: rgba(255,255,255,0.06);
      text-decoration: none; color: inherit; border: 1px solid transparent;
      transition: background 0.15s, border-color 0.15s;
    }
    .gm-card:hover { background: rgba(255,255,255,0.12); border-color: #38bdf8; }
    .gm-card.active { border-color: #f8fafc; background: rgba(248,250,252,0.10); }
    .gm-icon { font-size: 26px; flex-shrink: 0; }
    .gm-title { font-weight: 700; font-size: 15px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .gm-badge { font-size: 11px; background: #22c55e; color: #052e16; padding: 2px 7px; border-radius: 99px; }
    .gm-players { font-size: 11px; background: rgba(99, 102, 241, 0.25); color: #c7d2fe; border: 1px solid rgba(129, 140, 248, 0.4); padding: 2px 7px; border-radius: 99px; font-weight: 700; }
    .gm-desc { font-size: 12.5px; color: #94a3b8; margin-top: 3px; }
    .gm-hub-link {
      display: block; text-align: center; margin-top: 12px; padding: 10px;
      border-radius: 12px; background: rgba(255,255,255,0.08);
      color: #e2e8f0; text-decoration: none; font-weight: 700; font-size: 14px;
    }
    .gm-hub-link:hover { background: rgba(255,255,255,0.14); }
    .gm-active-link {
      display: block; text-align: center; margin-bottom: 14px; padding: 10px;
      border-radius: 12px; background: rgba(34,197,94,0.16); border: 1px solid rgba(34,197,94,0.45);
      color: #bbf7d0; text-decoration: none; font-weight: 800; font-size: 14px;
    }

    #gm-req-stack {
      position: fixed; top: 16px; right: 16px; z-index: 10050;
      display: flex; flex-direction: column; gap: 10px;
      width: min(350px, calc(100vw - 32px));
      font-family: system-ui, sans-serif;
      pointer-events: none;
    }
    .gm-req-toast {
      pointer-events: auto;
      background: #131c31;
      border: 2px solid #facc15;
      border-radius: 16px;
      padding: 14px;
      color: #f8fafc;
      box-shadow: 0 18px 40px rgba(0,0,0,0.65);
      animation: gmSlideIn 0.22s ease;
    }
    @keyframes gmSlideIn {
      from { transform: translateY(-14px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .gm-req-head { font-size: 12px; font-weight: 900; color: #fde047; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 5px; }
    .gm-req-body { font-size: 14px; line-height: 1.35; margin-bottom: 12px; }
    .gm-req-actions { display: flex; gap: 8px; }
    .gm-req-btn {
      flex: 1; padding: 9px 12px; border-radius: 10px; border: none;
      font-weight: 800; font-size: 13px; cursor: pointer; color: #fff;
    }
    .gm-req-allow { background: linear-gradient(135deg, #16a34a, #22c55e); }
    .gm-req-deny { background: linear-gradient(135deg, #dc2626, #ef4444); }
  `;
  document.head.appendChild(style);

  // 2. Floating Home + Active + Games bar
  if (currentFile !== "index.html" && currentFile !== "activegames.html") {
    const bar = document.createElement("div");
    bar.id = "gm-bar";
    bar.innerHTML = `
      <a id="gm-home" class="gm-btn" href="./index.html">🏠 Home</a>
      <a id="gm-active" class="gm-btn" href="./activegames.html">🟢 Active</a>
      <button id="gm-fab" class="gm-btn" type="button">🎮 Games</button>
    `;

    const overlay = document.createElement("div");
    overlay.id = "gm-overlay";
    overlay.innerHTML = `
      <div id="gm-modal">
        <div class="gm-header">
          <h2>🎮 Switch Game</h2>
          <button class="gm-close" aria-label="Close">&times;</button>
        </div>
        <a class="gm-active-link" href="./activegames.html">🟢 Browse Active Games &amp; Lobbies</a>
        <div class="gm-list">
          ${window.PARTY_GAMES.map(g => {
            const isCurrent = currentFile === g.file.toLowerCase();
            const isSoon = Boolean(g.comingSoon || g.disabled);
            const tag = isSoon ? "div" : "a";
            const attrs = isSoon
              ? `class="gm-card gm-coming-soon" style="opacity:0.55; pointer-events:none; cursor:not-allowed;" aria-disabled="true"`
              : `class="gm-card ${isCurrent ? "active" : ""}" href="./${g.file}"`;
            const badge = isSoon
              ? ` <span style="font-size:10px; padding:2px 6px; border-radius:999px; background:#f59e0b; color:#0f172a; font-weight:700; margin-left:6px; vertical-align:middle;">Coming Soon</span>`
              : "";
            return `
              <${tag} ${attrs}>
                <div class="gm-icon">${renderGameIcon(g)}</div>
                <div>
                  <div class="gm-title">
                    ${g.name}${badge}
                  </div>
                  <div class="gm-meta">${g.players || ""}</div>
                  <div class="gm-desc">${g.desc || ""}</div>
                </div>
              </${tag}>
            `;
          }).join("")}
        </div>
        <a class="gm-hub-link" href="./index.html">🏠 Back to Bryan Games Hub</a>
      </div>
    `;

    document.body.appendChild(bar);
    document.body.appendChild(overlay);

    bar.querySelector("#gm-fab").addEventListener("click", () => overlay.classList.add("open"));
    overlay.querySelector(".gm-close").addEventListener("click", () => overlay.classList.remove("open"));
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("open");
    });

    function updateMenuVisibility() {
      const homeEl = document.querySelector("#view-home, #screen-home, #home-view, #home-screen, [data-view='home']");
      if (!homeEl) return;
      const isHomeVisible =
        !homeEl.classList.contains("hidden") &&
        window.getComputedStyle(homeEl).display !== "none";
      bar.style.display = isHomeVisible ? "flex" : "none";
      if (!isHomeVisible) overlay.classList.remove("open");
    }

    updateMenuVisibility();
    const observer = new MutationObserver(updateMenuVisibility);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "style"]
    });

    window.setGamesMenuVisible = (show) => {
      bar.style.display = show ? "flex" : "none";
      if (!show) overlay.classList.remove("open");
    };
  }

  // 3. Global Host Approval Listener + Live Room Heartbeat + Leave Cleanup
  const reqStack = document.createElement("div");
  reqStack.id = "gm-req-stack";
  document.body.appendChild(reqStack);

  (async function initFirebaseHelpers() {
    try {
      const [appMod, authMod, fsMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js")
      ]);

      const firebaseConfig = {
        apiKey: "AIzaSyAdZ5auDDA3El1UReu52GcMv88L7MVjyM4",
        authDomain: "bwtrivia.firebaseapp.com",
        projectId: "bwtrivia",
        storageBucket: "bwtrivia.firebasestorage.app",
        messagingSenderId: "905208729759",
        appId: "1:905208729759:web:07633ff00736c3a387d2aa",
        measurementId: "G-QKW9L9WHMZ"
      };

      const app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(firebaseConfig);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);

      let unsubReqs = null;
      let hbInterval = null;
      let activeUser = null;
      let lastHeartbeatedId = null;
      let lastJoinedRoomCode = null;

      const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

      function isOnGameHome() {
        const homeEl = document.querySelector("#view-home, #screen-home, #home-view, #home-screen, [data-view='home']");
        if (!homeEl) return false;
        return !homeEl.classList.contains("hidden") && window.getComputedStyle(homeEl).display !== "none";
      }

      function detectActiveRoomCode() {
        if (isOnGameHome()) return null;
        const el = document.querySelector("#header-code, #lobby-code, #room-code-display");
        if (!el) return null;
        const txt = (el.textContent || "").trim().toUpperCase();
        if (/^[A-Z0-9]{4,8}$/.test(txt)) return txt;
        return null;
      }

      async function clearLastHeartbeat() {
        if (!lastHeartbeatedId) return;
        const oldId = lastHeartbeatedId;
        lastHeartbeatedId = null;
        try {
          await fsMod.updateDoc(fsMod.doc(db, "games", oldId), { hostHeartbeat: -1 });
        } catch {}
      }

      // Remove player from Firestore when they explicitly click Leave
      async function removePlayerFromRoom(code) {
        if (!code || !activeUser || currentFile === "holdem.html") return;
        if (lastJoinedRoomCode === code) lastJoinedRoomCode = null;

        // 1. Delete player doc from `players` collection
        try {
          await fsMod.deleteDoc(fsMod.doc(db, "players", `${code}_${activeUser.uid}`));
        } catch {}

        // 2. If this game uses a `seats` array (e.g. Euchre) and is in lobby, free their seat
        try {
          const gRef = fsMod.doc(db, "games", code);
          const snap = await fsMod.getDoc(gRef);
          if (snap.exists()) {
            const g = snap.data();
            if (g.status === "lobby" && Array.isArray(g.seats)) {
              const idx = g.seats.findIndex((s) => s && s.uid === activeUser.uid);
              if (idx !== -1) {
                const updated = [...g.seats];
                updated[idx] = null;
                await fsMod.updateDoc(gRef, { seats: updated });
              }
            }
          }
        } catch {}

        // 3. If they were the host, clear heartbeat immediately
        if (lastHeartbeatedId === code) {
          await clearLastHeartbeat();
        }
      }

      // Capture-phase listener so we grab the room code BEFORE the game's Leave handler clears the DOM
      if (currentFile !== "index.html" && currentFile !== "activegames.html" && currentFile !== "holdem.html") {
        document.addEventListener("click", (e) => {
          const leaveBtn = e.target.closest("#btn-leave-top, #btn-back-home, #btn-finished-home, [data-leave-room]");
          if (leaveBtn) {
            const code = detectActiveRoomCode() || lastJoinedRoomCode;
            if (code) removePlayerFromRoom(code);
          }
        }, true);
      }

      async function sendHeartbeat() {
        if (!activeUser || currentFile === "index.html" || currentFile === "activegames.html") return;

        if (currentFile === "holdem.html") {
          if (isOnGameHome()) {
            await clearLastHeartbeat();
            return;
          }
          try {
            const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, "games"), fsMod.where("gameType", "==", "holdem")));
            const myTable = snap.docs.find((d) => {
              const seats = d.data().seats || [];
              return seats.some((s) => s && s.uid === activeUser.uid);
            });
            if (myTable) {
              lastHeartbeatedId = myTable.id;
              await fsMod.updateDoc(fsMod.doc(db, "games", myTable.id), { hostHeartbeat: Date.now() });
            }
          } catch {}
          return;
        }

        const code = detectActiveRoomCode();
        if (!code) {
          await clearLastHeartbeat();
          return;
        }

        lastJoinedRoomCode = code;

        try {
          const ref = fsMod.doc(db, "games", code);
          const snap = await fsMod.getDoc(ref);
          if (snap.exists() && snap.data().hostId === activeUser.uid && snap.data().status !== "finished") {
            if (lastHeartbeatedId && lastHeartbeatedId !== code) {
              await clearLastHeartbeat();
            }
            lastHeartbeatedId = code;
            await fsMod.updateDoc(ref, { hostHeartbeat: Date.now() });
          }
        } catch {}
      }

      authMod.onAuthStateChanged(auth, (user) => {
        activeUser = user;
        if (unsubReqs) { unsubReqs(); unsubReqs = null; }
        if (hbInterval) { clearInterval(hbInterval); hbInterval = null; }

        if (!user) {
          reqStack.innerHTML = "";
          return;
        }

        if (currentFile !== "index.html" && currentFile !== "activegames.html") {
          setTimeout(sendHeartbeat, 2000);
          hbInterval = setInterval(sendHeartbeat, 25000);
        }

        const q = fsMod.query(
          fsMod.collection(db, "joinRequests"),
          fsMod.where("hostId", "==", user.uid)
        );

        unsubReqs = fsMod.onSnapshot(q, (snap) => {
          const now = Date.now();
          const pending = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .filter((r) => r.status === "pending" && (now - (r.createdAt || 0)) < 10 * 60 * 1000)
            .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

          reqStack.innerHTML = pending.map((r) => `
            <div class="gm-req-toast" data-req-id="${r.id}">
              <div class="gm-req-head">🔔 Join Request</div>
              <div class="gm-req-body">
                <strong>${esc(r.requesterName || "Someone")}</strong> wants to join
                <strong>${esc(r.gameName || "your game")}</strong>
                ${r.code ? `<span style="color:#94a3b8;">(${esc(r.code)})</span>` : ""}
              </div>
              <div class="gm-req-actions">
                <button type="button" class="gm-req-btn gm-req-allow" data-act="allow" data-id="${r.id}">✅ Allow</button>
                <button type="button" class="gm-req-btn gm-req-deny" data-act="deny" data-id="${r.id}">❌ Deny (2m)</button>
              </div>
            </div>
          `).join("");
        });
      });

      window.addEventListener("pagehide", () => {
        if (lastHeartbeatedId) clearLastHeartbeat();
      });

      reqStack.addEventListener("click", async (e) => {
        const btn = e.target.closest("[data-act]");
        if (!btn) return;
        const id = btn.dataset.id;
        const act = btn.dataset.act;
        btn.disabled = true;

        try {
          if (act === "allow") {
            await fsMod.updateDoc(fsMod.doc(db, "joinRequests", id), {
              status: "approved",
              resolvedAt: Date.now()
            });
          } else {
            await fsMod.updateDoc(fsMod.doc(db, "joinRequests", id), {
              status: "denied",
              deniedUntil: Date.now() + 2 * 60 * 1000,
              resolvedAt: Date.now()
            });
          }
        } catch {}
      });
    } catch {
      // Silently ignore if offline or module blocked
    }
  })();

  // 4. Auto-fill name & auto-join when redirected from Active Games approval
  (function handleAutoJoin() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("autojoin") !== "1") return;

    const code = (params.get("code") || "").trim().toUpperCase();
    const name = (params.get("name") || "").trim();
    const tableId = (params.get("table") || "").trim();

    const cleanUrl = code
      ? `${window.location.pathname}?code=${encodeURIComponent(code)}`
      : window.location.pathname;
    try { window.history.replaceState({}, "", cleanUrl); } catch {}

    if (currentFile === "holdem.html") {
      const nameIn = document.querySelector("#player-name-input");
      if (nameIn && name) {
        nameIn.value = name;
        localStorage.setItem("holdem_name", name);
      }
      if (!tableId) return;
      let tries = 0;
      const poll = setInterval(() => {
        tries++;
        const sitBtn = document.querySelector(`[data-join-table="${tableId}"]`);
        if (sitBtn && !sitBtn.disabled) {
          clearInterval(poll);
          sitBtn.click();
        } else if (tries > 25) {
          clearInterval(poll);
        }
      }, 250);
      return;
    }

    setTimeout(() => {
      const codeIn = document.querySelector("#join-code-input, #join-code");
      const nameIn = document.querySelector("#join-name-input, #join-name");
      const joinBtn = document.querySelector("#btn-join-game, #join-btn");

      if (codeIn && code) codeIn.value = code;
      if (nameIn && name) nameIn.value = name;
      if (joinBtn && !joinBtn.disabled && code && name) {
        joinBtn.click();
      }
    }, 600);
  })();
})();





/* === Global Rank Badge Helper & Floating Pill === */
window.__RANK_MAP__ = window.__RANK_MAP__ || { overall: {} };

window.getRankBadgeHtml = function (uid, gameKey) {
  if (!uid || !window.__RANK_MAP__) return "";
  const overall = window.__RANK_MAP__.overall ? window.__RANK_MAP__.overall[uid] : null;
  const gameRank = (gameKey && window.__RANK_MAP__[gameKey]) ? window.__RANK_MAP__[gameKey][uid] : null;
  const parts = [];
  if (gameRank === 1) parts.push('<span class="rk-badge rk-gold">👑 #1</span>');
  else if (gameRank && gameRank <= 3) parts.push('<span class="rk-badge rk-silver">#' + gameRank + '</span>');
  if (overall === 1 && gameRank !== 1) parts.push('<span class="rk-badge rk-overall">🏆 Site #1</span>');
  return parts.join(" ");
};

(function injectGlobalRankUI() {
  if (!document.getElementById("rk-badge-style")) {
    const st = document.createElement("style");
    st.id = "rk-badge-style";
    st.textContent = [
      ".rk-badge{display:inline-flex;align-items:center;gap:3px;margin-left:5px;padding:1px 6px;border-radius:999px;font:800 11px/1.3 system-ui,sans-serif;vertical-align:middle;}",
      ".rk-gold{background:rgba(250,204,21,0.2);color:#facc15;border:1px solid rgba(250,204,21,0.5);}",
      ".rk-silver{background:rgba(226,232,240,0.16);color:#e2e8f0;border:1px solid rgba(226,232,240,0.4);}",
      ".rk-overall{background:rgba(56,189,248,0.2);color:#38bdf8;border:1px solid rgba(56,189,248,0.45);}"
    ].join("");
    document.head.appendChild(st);
  }
})();
