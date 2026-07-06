// ---------- STORAGE ----------
const STORAGE_KEY = "heroTriviaProfile";

function loadProfile() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}

function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

function defaultProfile(name) {
  return {
    name: name || "Hero",
    bestScore: 0,
    gamesPlayed: 0,
    badges: { bronze: 0, silver: 0, gold: 0 },
    stickers: []
  };
}

function getOrCreateProfile(name) {
  let profile = loadProfile();
  if (!profile) {
    profile = defaultProfile(name);
    saveProfile(profile);
  } else if (name && profile.name !== name) {
    profile.name = name;
    saveProfile(profile);
  }
  return profile;
}

// ---------- HELPERS ----------
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

const TIER_PLAN = ["easy", "easy", "easy", "medium", "medium", "medium", "medium", "hard", "hard", "hard"];
const POINTS = { easy: 10, medium: 20, hard: 30 };
const BADGE_INFO = {
  bronze: { icon: "🥉", label: "Bronze" },
  silver: { icon: "🥈", label: "Silver" },
  gold:   { icon: "🥇", label: "Gold" }
};

// ---------- APP STATE ----------
let playerName = "";
let profile = null;
let selectedCharacterId = null;

let run = null; // { character, questions, index, lives, score, badgesEarned }

// ---------- CHARACTER SELECT ----------
function renderCharacterGrid() {
  const grid = document.getElementById("char-grid");
  grid.innerHTML = "";
  CHARACTERS.forEach(ch => {
    const card = document.createElement("div");
    card.className = "char-card";
    card.dataset.id = ch.id;
    card.innerHTML = `
      <div class="char-badge" style="background:${ch.color};">${ch.emoji}</div>
      <div class="char-name">${ch.name}</div>
      <div class="char-cat">${CATEGORY_LABELS[ch.category]}</div>
    `;
    card.addEventListener("click", () => {
      selectedCharacterId = ch.id;
      document.querySelectorAll(".char-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
    });
    grid.appendChild(card);
  });
}

// ---------- BUILD A RUN'S QUESTION SET ----------
function buildRunQuestions(categoryId) {
  const tierCounts = { easy: 3, medium: 4, hard: 3 };
  const chosen = [];

  ["easy", "medium", "hard"].forEach(tier => {
    const pool = QUESTIONS.filter(q => q.difficulty === tier);
    const matching = shuffle(pool.filter(q => q.category === categoryId));
    const others = shuffle(pool.filter(q => q.category !== categoryId));
    const combined = matching.concat(others);
    for (let i = 0; i < tierCounts[tier]; i++) {
      chosen.push(combined[i]);
    }
  });

  return chosen;
}

// ---------- START A RUN ----------
function startRun(characterId) {
  const character = CHARACTERS.find(c => c.id === characterId);
  run = {
    character,
    questions: buildRunQuestions(character.category),
    index: 0,
    lives: 3,
    score: 0,
    badgesEarned: []
  };
  showScreen("screen-game");
  renderHUD();
  renderQuestion();
}

function renderHUD() {
  document.getElementById("hud-hearts").textContent = "❤️".repeat(run.lives) + "🖤".repeat(3 - run.lives);
  document.getElementById("hud-score").textContent = run.score + " pts";

  const bar = document.getElementById("difficulty-bar");
  bar.innerHTML = "";
  TIER_PLAN.forEach((tier, i) => {
    const seg = document.createElement("div");
    seg.className = "difficulty-seg";
    if (i < run.index) seg.classList.add("done");
    else if (i === run.index) seg.classList.add("current");
    bar.appendChild(seg);
  });
}

function renderQuestion() {
  const q = run.questions[run.index];
  const tagEl = document.getElementById("question-tag");
  tagEl.textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
  tagEl.className = "tag " + q.difficulty;

  document.getElementById("question-text").textContent = q.text;

  const feedback = document.getElementById("feedback");
  feedback.style.display = "none";
  feedback.textContent = "";

  const list = document.getElementById("options-list");
  list.innerHTML = "";
  const order = shuffle(q.options.map((text, i) => ({ text, isCorrect: i === q.correct })));
  order.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => handleAnswer(btn, opt.isCorrect, q.difficulty));
    list.appendChild(btn);
  });
}

function handleAnswer(button, isCorrect, difficulty) {
  const buttons = document.querySelectorAll("#options-list .opt-btn");
  buttons.forEach(b => b.disabled = true);

  const feedback = document.getElementById("feedback");
  feedback.style.display = "block";

  if (isCorrect) {
    button.classList.add("correct");
    run.score += POINTS[difficulty];
    feedback.textContent = "Correct! ⭐";
    feedback.className = "feedback good";
  } else {
    button.classList.add("wrong");
    run.lives -= 1;
    feedback.textContent = "Not quite!";
    feedback.className = "feedback bad";
    buttons.forEach(b => {
      if (b.textContent === run.questions[run.index].options[run.questions[run.index].correct]) {
        b.classList.add("correct");
      }
    });
  }

  renderHUD();

  setTimeout(() => {
    if (run.lives <= 0) {
      finishRun(false);
      return;
    }
    run.index += 1;
    checkTierBadge();
    if (run.index >= run.questions.length) {
      finishRun(true);
    } else {
      renderHUD();
      renderQuestion();
    }
  }, 1100);
}

function checkTierBadge() {
  if (run.index === 3 && !run.badgesEarned.includes("bronze")) run.badgesEarned.push("bronze");
  if (run.index === 7 && !run.badgesEarned.includes("silver")) run.badgesEarned.push("silver");
  if (run.index === 10 && !run.badgesEarned.includes("gold")) run.badgesEarned.push("gold");
}

function renderBadgeRow(container, earnedList) {
  container.innerHTML = "";
  ["bronze", "silver", "gold"].forEach(key => {
    const info = BADGE_INFO[key];
    const pill = document.createElement("div");
    const earned = earnedList.includes(key);
    pill.className = "badge-pill" + (earned ? "" : " locked");
    pill.innerHTML = `<div class="icon">${info.icon}</div><div class="label">${info.label}</div>`;
    container.appendChild(pill);
  });
}

function finishRun(won) {
  profile.gamesPlayed += 1;
  profile.bestScore = Math.max(profile.bestScore, run.score);
  run.badgesEarned.forEach(key => { profile.badges[key] += 1; });
  if (won && !profile.stickers.includes(run.character.id)) {
    profile.stickers.push(run.character.id);
  }
  saveProfile(profile);

  if (won) {
    document.getElementById("win-subtitle").textContent =
      `${run.character.name} thanks you for finishing the ${CATEGORY_LABELS[run.character.category]} course!`;
    document.getElementById("win-score").textContent = run.score;
    renderBadgeRow(document.getElementById("win-badges"), run.badgesEarned);
    showScreen("screen-win");
  } else {
    document.getElementById("gameover-subtitle").textContent =
      `You made it to question ${run.index + 1} of 10 with ${run.character.name}. Give it another shot!`;
    document.getElementById("gameover-score").textContent = run.score;
    renderBadgeRow(document.getElementById("gameover-badges"), run.badgesEarned);
    showScreen("screen-gameover");
  }
}

// ---------- PROFILE SCREEN ----------
function renderProfileScreen() {
  document.getElementById("profile-name").textContent = profile.name + "'s profile";
  document.getElementById("profile-best").textContent = profile.bestScore;
  document.getElementById("profile-games").textContent = profile.gamesPlayed;
  document.getElementById("profile-stickers-count").textContent = profile.stickers.length + "/12";

  const totalBadges = ["bronze", "silver", "gold"].filter(k => profile.badges[k] > 0);
  const badgeRow = document.getElementById("profile-badges");
  badgeRow.innerHTML = "";
  ["bronze", "silver", "gold"].forEach(key => {
    const info = BADGE_INFO[key];
    const count = profile.badges[key];
    const pill = document.createElement("div");
    pill.className = "badge-pill" + (count > 0 ? "" : " locked");
    pill.innerHTML = `<div class="icon">${info.icon}</div><div class="label">${info.label} x${count}</div>`;
    badgeRow.appendChild(pill);
  });

  const stickerGrid = document.getElementById("profile-stickers");
  stickerGrid.innerHTML = "";
  CHARACTERS.forEach(ch => {
    const unlocked = profile.stickers.includes(ch.id);
    const el = document.createElement("div");
    el.className = "sticker" + (unlocked ? "" : " locked");
    el.innerHTML = `<div class="icon">${ch.emoji}</div><div class="name">${ch.name}</div>`;
    stickerGrid.appendChild(el);
  });

  showScreen("screen-profile");
}

// ---------- WIRE UP BUTTONS ----------
document.getElementById("btn-start").addEventListener("click", () => {
  const nameInput = document.getElementById("player-name").value.trim();
  playerName = nameInput || "Hero";
  profile = getOrCreateProfile(playerName);
  renderCharacterGrid();
  selectedCharacterId = null;
  showScreen("screen-character");
});

document.getElementById("btn-view-profile-start").addEventListener("click", () => {
  profile = getOrCreateProfile(null) || defaultProfile("Hero");
  renderProfileScreen();
});

document.getElementById("btn-confirm-character").addEventListener("click", () => {
  if (!selectedCharacterId) {
    alert("Pick a hero first!");
    return;
  }
  startRun(selectedCharacterId);
});

document.getElementById("btn-win-again").addEventListener("click", () => {
  renderCharacterGrid();
  selectedCharacterId = null;
  showScreen("screen-character");
});
document.getElementById("btn-win-profile").addEventListener("click", renderProfileScreen);

document.getElementById("btn-gameover-again").addEventListener("click", () => {
  renderCharacterGrid();
  selectedCharacterId = null;
  showScreen("screen-character");
});
document.getElementById("btn-gameover-profile").addEventListener("click", renderProfileScreen);

document.getElementById("btn-profile-play").addEventListener("click", () => {
  renderCharacterGrid();
  selectedCharacterId = null;
  showScreen("screen-character");
});

document.getElementById("btn-reset-profile").addEventListener("click", () => {
  const sure = confirm("This clears your best score, badges, and stickers. Start fresh?");
  if (sure) {
    localStorage.removeItem(STORAGE_KEY);
    profile = defaultProfile(profile ? profile.name : "Hero");
    saveProfile(profile);
    renderProfileScreen();
  }
});
