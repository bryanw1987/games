// games-menu.js — Shared game list + floating Home & Games bar
window.PARTY_GAMES = [
  {
    name: "TriviaPulse",
    file: "triviapulse.html",
    icon: "⚡",
    players: "2+ Players",
    desc: "Fast-paced live multiplayer trivia with speed scoring."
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
    desc: "Match hilarious Red Cards to the Judge's Green Prompt — 350 built-in cards."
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
    desc: "Spin the wheel, guess letters, buy vowels, and solve 80+ puzzles before you hit Bankrupt."
  },
  {
    name: "Euchre",
    file: "euchre.html",
    icon: "♠️",
    players: "4 Players (2v2)",
    desc: "Classic 4-player 2v2 Euchre with Right & Left Bowers, Going Alone, Stick the Dealer & optional bots."
  },
  {
    name: "Texas Hold'em",
    file: "holdem.html",
    icon: "♠️",
    players: "2–8 Players",
    desc: "Drop-in poker tables with $100,000 chip stacks! Join or leave any open table anytime."
  }
];

(function initGamesMenu() {
  const path = window.location.pathname;
  const currentFile = path.split("/").pop() || "index.html";

  // Don't show the floating buttons on the Bryan Games hub itself
  if (currentFile.toLowerCase() === "index.html") return;

  // 1. Inject styles
  const style = document.createElement("style");
  style.textContent = `
    #gm-bar {
      position: fixed; bottom: 20px; right: 20px; z-index: 9998;
      display: flex; align-items: center; gap: 10px;
      font-family: system-ui, sans-serif;
    }
    .gm-btn {
      border: none; border-radius: 999px; padding: 12px 18px;
      font-family: inherit; font-weight: 700; font-size: 15px;
      cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.35);
      display: flex; align-items: center; gap: 7px;
      text-decoration: none; color: #fff; transition: transform 0.15s;
    }
    .gm-btn:hover { transform: scale(1.05); }
    #gm-home {
      background: #1e293b; border: 1px solid rgba(255,255,255,0.18);
    }
    #gm-fab {
      background: linear-gradient(135deg, #6366f1, #ec4899);
    }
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
    .gm-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .gm-header h2 { margin: 0; font-size: 20px; }
    .gm-close { background: none; border: none; color: #94a3b8; font-size: 24px; cursor: pointer; }
    .gm-list { display: flex; flex-direction: column; gap: 10px; }
    .gm-card {
      display: flex; align-items: center; gap: 14px; padding: 14px;
      border-radius: 14px; background: rgba(255,255,255,0.06);
      text-decoration: none; color: inherit; border: 1px solid transparent;
      transition: background 0.15s, border-color 0.15s;
    }
    .gm-card:hover { background: rgba(255,255,255,0.12); border-color: #818cf8; }
    .gm-card.active { border-color: #22c55e; background: rgba(34,197,94,0.12); }
    .gm-icon { font-size: 28px; flex-shrink: 0; }
    .gm-title { font-weight: 700; font-size: 16px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .gm-badge { font-size: 11px; background: #22c55e; color: #052e16; padding: 2px 7px; border-radius: 99px; }
    .gm-players { font-size: 11px; background: rgba(99, 102, 241, 0.25); color: #c7d2fe; border: 1px solid rgba(129, 140, 248, 0.4); padding: 2px 7px; border-radius: 99px; font-weight: 700; }
    .gm-desc { font-size: 13px; color: #94a3b8; margin-top: 3px; }
    .gm-hub-link {
      display: block; text-align: center; margin-top: 14px; padding: 10px;
      border-radius: 12px; background: rgba(255,255,255,0.08);
      color: #e2e8f0; text-decoration: none; font-weight: 600; font-size: 14px;
    }
    .gm-hub-link:hover { background: rgba(255,255,255,0.14); }
  `;
  document.head.appendChild(style);

  // 2. Inject floating Home + Games bar & modal
  const bar = document.createElement("div");
  bar.id = "gm-bar";
  bar.innerHTML = `
    <a id="gm-home" class="gm-btn" href="./index.html">🏠 Home</a>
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
      <div class="gm-list">
        ${window.PARTY_GAMES.map(g => {
          const isCurrent = currentFile.toLowerCase() === g.file.toLowerCase();
          return `
            <a class="gm-card ${isCurrent ? "active" : ""}" href="./${g.file}">
              <div class="gm-icon">${g.icon}</div>
              <div>
                <div class="gm-title">
                  ${g.name}${g.players ? `<span class="gm-players">👥 ${g.players}</span>` : ""}
                  ${isCurrent ? '<span class="gm-badge">Playing</span>' : ""}
                </div>
                <div class="gm-desc">${g.desc}</div>
              </div>
            </a>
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

  // 3. Auto-hide when not on the game's home screen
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
})();
