const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// HUD & Overlay Elements
const levelDisplay = document.getElementById("levelDisplay");
const healthDisplay = document.getElementById("healthDisplay");
const crystalDisplay = document.getElementById("crystalDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const timerDisplay = document.getElementById("timerDisplay");

const startOverlay = document.getElementById("startOverlay");
const levelOverlay = document.getElementById("levelOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");
const victoryOverlay = document.getElementById("victoryOverlay");

const levelCompleteTitle = document.getElementById("levelCompleteTitle");
const levelCompleteDesc = document.getElementById("levelCompleteDesc");
const victoryStats = document.getElementById("victoryStats");

// Exactly 3 Playable Levels
const LEVELS = [
  {
    name: "Magical Light Trail",
    timeLimit: 90,
    worldWidth: 2100,
    skyTop: "#081c15",
    skyBottom: "#1b4332",
    groundColor: "#1e3a2f",
    grassColor: "#40916c",
    treeColor: "#0f291e",
    fireflyColor: "#a7f3d0",
    spawn: { x: 80, y: 380 },
    portal: { x: 1960, y: 350, w: 56, h: 90 },
    platforms: [
      { x: 0, y: 460, w: 720, h: 80 },
      { x: 780, y: 460, w: 540, h: 80 },
      { x: 1380, y: 460, w: 720, h: 80 },
      { x: 260, y: 380, w: 180, h: 22 },
      { x: 500, y: 330, w: 160, h: 22 },
      { x: 900, y: 370, w: 180, h: 22 },
      { x: 1140, y: 310, w: 160, h: 22 },
      { x: 1500, y: 370, w: 180, h: 22 },
      { x: 1740, y: 410, w: 140, h: 22 }
    ],
    crystals: [
      { x: 580, y: 290 },
      { x: 1220, y: 270 },
      { x: 1590, y: 330 }
    ],
    trail: [
      { x: 140, y: 430 },
      { x: 220, y: 410 },
      { x: 350, y: 350 },
      { x: 460, y: 340 },
      { x: 580, y: 300 },
      { x: 750, y: 420 },
      { x: 860, y: 410 },
      { x: 990, y: 340 },
      { x: 1220, y: 280 },
      { x: 1350, y: 420 },
      { x: 1470, y: 400 },
      { x: 1590, y: 340 },
      { x: 1780, y: 380 },
      { x: 1920, y: 400 }
    ],
    enemies: []
  },
  {
    name: "Forest of Moving Shadows",
    timeLimit: 120,
    worldWidth: 2500,
    skyTop: "#0d0824",
    skyBottom: "#24164d",
    groundColor: "#1f1b3a",
    grassColor: "#818cf8",
    treeColor: "#120d2b",
    fireflyColor: "#c084fc",
    spawn: { x: 70, y: 380 },
    portal: { x: 2350, y: 230, w: 56, h: 90 },
    platforms: [
      { x: 0, y: 460, w: 460, h: 80 },
      { x: 560, y: 420, w: 140, h: 22, moveX: 90, speed: 1.6 },
      { x: 860, y: 460, w: 420, h: 80 },
      { x: 1380, y: 390, w: 140, h: 22, moveY: 70, speed: 1.4 },
      { x: 1620, y: 460, w: 420, h: 80 },
      { x: 2140, y: 320, w: 360, h: 220 },
      { x: 220, y: 340, w: 140, h: 22 },
      { x: 960, y: 320, w: 160, h: 22 },
      { x: 1180, y: 240, w: 140, h: 22 },
      { x: 1740, y: 330, w: 160, h: 22 },
      { x: 1960, y: 260, w: 120, h: 22 }
    ],
    crystals: [
      { x: 280, y: 300 },
      { x: 630, y: 370 },
      { x: 1240, y: 200 },
      { x: 2010, y: 220 }
    ],
    enemies: [
      { x: 280, y: 430, minX: 180, maxX: 430, speed: 0.9, type: "wisp" },
      { x: 980, y: 430, minX: 880, maxX: 1240, speed: 1.1, type: "wisp" },
      { x: 1760, y: 430, minX: 1640, maxX: 2000, speed: 1.2, type: "wisp" },
      { x: 2220, y: 290, minX: 2150, maxX: 2320, speed: 0.95, type: "wisp" }
    ],
    obstacles: [
      { x: 500, y: 360, w: 26, h: 26, moveY: 45, speed: 1.2 },
      { x: 1090, y: 270, w: 26, h: 26, moveX: 55, speed: 1.1 },
      { x: 1540, y: 340, w: 26, h: 26, moveY: 50, speed: 1.3 },
      { x: 2060, y: 260, w: 26, h: 26, moveY: 40, speed: 1.1 }
    ],
    trails: [
      [
        { x: 120, y: 420 },
        { x: 280, y: 300 },
        { x: 460, y: 380 },
        { x: 630, y: 370 },
        { x: 880, y: 410 },
        { x: 1040, y: 280 },
        { x: 1240, y: 200 },
        { x: 1450, y: 350 },
        { x: 1680, y: 410 },
        { x: 1810, y: 290 },
        { x: 2010, y: 220 },
        { x: 2250, y: 270 }
      ],
      [
        { x: 120, y: 420 },
        { x: 340, y: 410 },
        { x: 630, y: 370 },
        { x: 960, y: 300 },
        { x: 1240, y: 200 },
        { x: 1420, y: 290 },
        { x: 1740, y: 310 },
        { x: 2010, y: 220 },
        { x: 2250, y: 270 }
      ]
    ]
  },
  {
    name: "Hidden Shrine Awakening",
    timeLimit: 150,
    worldWidth: 2700,
    skyTop: "#1f1209",
    skyBottom: "#4a2511",
    groundColor: "#3b2314",
    grassColor: "#f59e0b",
    treeColor: "#26150b",
    fireflyColor: "#fde68a",
    spawn: { x: 70, y: 380 },
    portal: { x: 2540, y: 170, w: 56, h: 90 },
    platforms: [
      { x: 0, y: 460, w: 420, h: 80 },
      { x: 520, y: 390, w: 130, h: 22, moveY: 60, speed: 1.8 },
      { x: 740, y: 330, w: 160, h: 22 },
      { x: 990, y: 430, w: 380, h: 110 },
      { x: 1120, y: 290, w: 140, h: 22 },
      { x: 1460, y: 350, w: 140, h: 22, moveX: 110, speed: 2.0 },
      { x: 1760, y: 430, w: 360, h: 110 },
      { x: 1860, y: 290, w: 150, h: 22 },
      { x: 2100, y: 230, w: 130, h: 22, moveY: 55, speed: 1.8 },
      { x: 2340, y: 260, w: 360, h: 280 }
    ],
    crystals: [
      { x: 1925, y: 250 },
      { x: 2160, y: 185 },
      { x: 2400, y: 220 },
      { x: 2565, y: 120 },
      { x: 2640, y: 220 }
    ],
    switches: [
      { x: 2380, y: 260 },
      { x: 2475, y: 260 },
      { x: 2635, y: 260 }
    ],
    enemies: [
      { x: 260, y: 430, minX: 160, maxX: 390, speed: 2.0, type: "guardian" },
      { x: 1120, y: 400, minX: 1010, maxX: 1330, speed: 2.4, type: "guardian" },
      { x: 1900, y: 400, minX: 1780, maxX: 2080, speed: 2.5, type: "guardian" },
      { x: 2420, y: 230, minX: 2350, maxX: 2510, speed: 2.0, type: "guardian" }
    ]
  }
];

// Audio helper (Web Audio API)
const audioCtx = window.AudioContext ? new AudioContext() : null;
function playTone(freq, duration, type = "sine", volume = 0.08) {
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// Lightweight optional ambient forest music (Web Audio API)
let musicEnabled = false;
let musicInterval = null;
const forestNotes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
let noteIndex = 0;

function toggleMusic() {
  musicEnabled = !musicEnabled;
  const btn = document.getElementById("musicBtn");
  btn.textContent = musicEnabled ? "🔊 Music" : "🔇 Music";
  if (musicEnabled) {
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    musicInterval = setInterval(() => {
      if (state.mode === "playing") {
        playTone(forestNotes[noteIndex % forestNotes.length], 0.65, "sine", 0.03);
        noteIndex++;
      }
    }, 750);
  } else if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

document.getElementById("musicBtn").addEventListener("click", toggleMusic);

// Game State
const state = {
  mode: "start", // start | playing | levelComplete | gameOver | victory
  levelIndex: 0,
  score: 0,
  cameraX: 0,
  keys: {},
  platforms: [],
  crystals: [],
  enemies: [],
  obstacles: [],
  switches: [],
  shrineAwakened: false,
  sparks: [],
  particles: [],
  fireflies: [],
  decorations: [],
  magicalLights: [],
  timeLeft: 90,
  frameCount: 0,
  time: 0
};

const player = {
  x: 80,
  y: 380,
  w: 32,
  h: 44,
  vx: 0,
  vy: 0,
  speed: 4.5,
  jumpForce: -12.5,
  gravity: 0.58,
  onGround: false,
  coyoteTimer: 0,
  jumpBuffer: 0,
  facing: 1,
  health: 3,
  maxHealth: 3,
  invulnTimer: 0,
  sparkCooldown: 0
};

function initFireflies(color) {
  state.fireflies = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * (canvas.height - 60),
    r: 1.8 + Math.random() * 2.6,
    phase: Math.random() * Math.PI * 2,
    speed: 0.3 + Math.random() * 0.7,
    color
  }));

  state.magicalLights = Array.from({ length: 8 }, (_, i) => ({
    x: 90 + i * 125 + Math.random() * 40,
    y: 60 + Math.random() * 170,
    r: 28 + Math.random() * 34,
    phase: Math.random() * Math.PI * 2,
    color
  }));
}

function initDecorations() {
  state.decorations = [];
  const flowerColors = ["#f472b6", "#38bdf8", "#facc15", "#c084fc", "#fb7185"];
  const mushroomColors = ["#ec4899", "#22d3ee", "#f59e0b", "#a855f7"];

  for (const p of state.platforms) {
    if (p.moveX || p.moveY) continue;
    for (let x = p.x + 18; x < p.x + p.w - 18; x += 26 + Math.random() * 24) {
      const roll = Math.random();
      if (roll < 0.45) {
        state.decorations.push({
          type: "flower",
          x,
          y: p.y,
          color: flowerColors[Math.floor(Math.random() * flowerColors.length)],
          h: 10 + Math.random() * 8,
          phase: Math.random() * Math.PI * 2
        });
      } else if (roll < 0.72) {
        state.decorations.push({
          type: "mushroom",
          x,
          y: p.y,
          color: mushroomColors[Math.floor(Math.random() * mushroomColors.length)],
          size: 8 + Math.random() * 6
        });
      } else if (state.levelIndex === 1) {
    // Glowing Stone Bridge at the end of Level 2
    const bridgeX = portal.x - 95;
    const bridgeY = portal.y + portal.h - 14;
    const bridgeW = 155;

    ctx.fillStyle = allCollected ? "#475569" : "#334155";
    ctx.fillRect(bridgeX, bridgeY, bridgeW, 14);

    // Stone arch / destination pillars
    ctx.fillStyle = "#334155";
    ctx.fillRect(portal.x - 4, portal.y, 10, portal.h);
    ctx.fillRect(portal.x + portal.w - 6, portal.y, 10, portal.h);

    if (allCollected) {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);

      ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 6, portal.w - 12, portal.h - 6, [18, 18, 0, 0]);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);
    }
  } else {
        state.decorations.push({
          type: "grass",
          x,
          y: p.y,
          h: 8 + Math.random() * 7,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  }
}

function loadLevel(index) {
  state.levelIndex = index;
  const lvl = LEVELS[index];

  player.x = lvl.spawn.x;
  player.y = lvl.spawn.y;
  player.vx = 0;
  player.vy = 0;
  player.onGround = false;
  player.health = player.maxHealth;
  player.invulnTimer = 0;
  player.sparkCooldown = 0;

  state.cameraX = 0;
  state.timeLeft = lvl.timeLimit || 120;
  state.frameCount = 0;
  state.shrineAwakened = false;
  state.sparks = [];
  state.particles = [];

  state.platforms = lvl.platforms.map((p) => ({
    ...p,
    baseX: p.x,
    baseY: p.y,
    dx: 0,
    dy: 0
  }));

  state.crystals = lvl.crystals.map((c) => ({
    x: c.x,
    y: c.y,
    r: 12,
    collected: false,
    bobOffset: Math.random() * Math.PI * 2
  }));

  state.enemies = lvl.enemies.map((e) => ({
    ...e,
    w: 34,
    h: 30,
    dir: 1,
    alive: true
  }));

  state.obstacles = (lvl.obstacles || []).map((o) => ({
    ...o,
    baseX: o.x,
    baseY: o.y
  }));

  state.switches = (lvl.switches || []).map((s) => ({
    ...s,
    activated: false
  }));

  initFireflies(lvl.fireflyColor);
  initDecorations();
  updateHUD();
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateHUD() {
  const lvl = LEVELS[state.levelIndex];
  const collected = state.crystals.filter((c) => c.collected).length;
  levelDisplay.textContent = `Level ${state.levelIndex + 1} / ${LEVELS.length}: ${lvl.name}`;
  healthDisplay.textContent = "❤️".repeat(Math.max(0, player.health)) + "🖤".repeat(Math.max(0, player.maxHealth - player.health));
  timerDisplay.textContent = `⏳ ${formatTime(state.timeLeft)}`;
  crystalDisplay.textContent = `💎 ${collected} / ${state.crystals.length}`;
  scoreDisplay.textContent = `✨ ${state.score}`;
}

function spawnParticles(x, y, color, count = 10) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3.5;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 24 + Math.random() * 16,
      maxLife: 40,
      color,
      size: 2 + Math.random() * 3
    });
  }
}

function setOverlay(mode) {
  state.mode = mode;
  startOverlay.classList.toggle("active", mode === "start");
  levelOverlay.classList.toggle("active", mode === "levelComplete");
  gameOverOverlay.classList.toggle("active", mode === "gameOver");
  victoryOverlay.classList.toggle("active", mode === "victory");
}

function castSpark() {
  if (player.sparkCooldown > 0) return;
  player.sparkCooldown = 22;
  state.sparks.push({
    x: player.x + (player.facing > 0 ? player.w : 0),
    y: player.y + player.h * 0.45,
    vx: player.facing * 9,
    r: 6,
    life: 55
  });
  playTone(660, 0.12, "triangle", 0.06);
}

function damagePlayer() {
  if (player.invulnTimer > 0) return;
  player.health -= 1;
  player.invulnTimer = 70;
  player.vy = -8;
  spawnParticles(player.x + player.w / 2, player.y + player.h / 2, "#f87171", 14);
  playTone(180, 0.22, "sawtooth", 0.09);
  updateHUD();

  if (player.health <= 0) {
    setOverlay("gameOver");
  }
}

function rectOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// Forgiving hitbox helper for beginner-friendly collisions
function rectOverlapFair(a, b, pad = 6) {
  return (
    a.x + pad < b.x + b.w - pad &&
    a.x + a.w - pad > b.x + pad &&
    a.y + pad < b.y + b.h - pad &&
    a.y + a.h - pad > b.y + pad
  );
}

function update() {
  state.time += 0.03;
  if (state.mode !== "playing") return;

  state.frameCount++;
  if (state.frameCount % 60 === 0) {
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    timerDisplay.textContent = `⏳ ${formatTime(state.timeLeft)}`;
    if (state.timeLeft <= 0) {
      playTone(150, 0.3, "sawtooth", 0.09);
      setOverlay("gameOver");
      return;
    }
  }

  const lvl = LEVELS[state.levelIndex];

  // Moving platforms
  for (const p of state.platforms) {
    const prevX = p.x;
    const prevY = p.y;
    if (p.moveX) {
      p.x = p.baseX + Math.sin(state.time * p.speed) * p.moveX;
    }
    if (p.moveY) {
      p.y = p.baseY + Math.sin(state.time * p.speed) * p.moveY;
    }
    p.dx = p.x - prevX;
    p.dy = p.y - prevY;
  }

  // Smooth horizontal movement (acceleration & deceleration)
  const moveLeft = state.keys["ArrowLeft"] || state.keys["KeyA"];
  const moveRight = state.keys["ArrowRight"] || state.keys["KeyD"];
  let targetVx = 0;
  if (moveLeft && !moveRight) {
    targetVx = -player.speed;
    player.facing = -1;
  } else if (moveRight && !moveLeft) {
    targetVx = player.speed;
    player.facing = 1;
  }
  player.vx += (targetVx - player.vx) * 0.25;
  if (Math.abs(player.vx) < 0.1 && targetVx === 0) player.vx = 0;

  // Coyote time & jump buffer for easy, forgiving platforming
  if (player.onGround) {
    player.coyoteTimer = 7;
  } else if (player.coyoteTimer > 0) {
    player.coyoteTimer--;
  }

  const jumpPressed = state.keys["ArrowUp"] || state.keys["KeyW"] || state.keys["Space"];
  if (jumpPressed) {
    player.jumpBuffer = 7;
  } else if (player.jumpBuffer > 0) {
    player.jumpBuffer--;
  }

  if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
    player.vy = player.jumpForce;
    player.onGround = false;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
    spawnParticles(player.x + player.w / 2, player.y + player.h, "#a7f3d0", 6);
    playTone(420, 0.14, "sine", 0.07);
  }

  if (state.keys["KeyF"]) {
    castSpark();
  }

  if (player.invulnTimer > 0) player.invulnTimer--;
  if (player.sparkCooldown > 0) player.sparkCooldown--;

  // Apply gravity & move, clamping to world boundaries
  player.vy = Math.min(player.vy + player.gravity, 14);
  player.x += player.vx;
  if (player.x < 0) {
    player.x = 0;
    player.vx = 0;
  } else if (player.x > lvl.worldWidth - player.w) {
    player.x = lvl.worldWidth - player.w;
    player.vx = 0;
  }

  const prevBottom = player.y + player.h;
  player.y += player.vy;
  if (player.y < 0) {
    player.y = 0;
    if (player.vy < 0) player.vy = 0;
  }
  player.onGround = false;

  // Platform collisions (top landing)
  for (const p of state.platforms) {
    const withinX = player.x + player.w > p.x + 4 && player.x < p.x + p.w - 4;
    if (withinX && player.vy >= 0 && prevBottom <= p.y + 10 && player.y + player.h >= p.y) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.onGround = true;
      player.x += p.dx;
    }
  }

  // Pitfall check
  if (player.y > canvas.height + 60) {
    player.health = 0;
    updateHUD();
    playTone(150, 0.3, "sawtooth", 0.09);
    setOverlay("gameOver");
    return;
  }

  // Moving Obstacles (Shadow Orbs)
  for (const o of state.obstacles) {
    ctx.save();
    const ox = o.x + o.w / 2;
    const oy = o.y + o.h / 2;
    ctx.shadowColor = "#c084fc";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#581c87";
    ctx.beginPath();
    ctx.arc(ox, oy, o.w / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e879f9";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Sparks update
  for (let i = state.sparks.length - 1; i >= 0; i--) {
    const s = state.sparks[i];
    s.x += s.vx;
    s.life--;
    let hit = false;
    for (const e of state.enemies) {
      if (!e.alive) continue;
      if (s.x > e.x && s.x < e.x + e.w && s.y > e.y && s.y < e.y + e.h) {
        e.alive = false;
        hit = true;
        state.score += 100;
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, "#fde047", 14);
        playTone(520, 0.16, "triangle", 0.08);
        updateHUD();
        break;
      }
    }
    if (hit || s.life <= 0) {
      state.sparks.splice(i, 1);
    }
  }

  // Shrine Switches (Level 3 Puzzle)
  for (const sw of state.switches) {
    ctx.save();
    ctx.fillStyle = "#44403c";
    ctx.fillRect(sw.x - 10, sw.y - 6, 20, 6);

    ctx.shadowColor = sw.activated ? "#34d399" : "#fbbf24";
    ctx.shadowBlur = sw.activated ? 16 : 8;
    ctx.fillStyle = sw.activated ? "#34d399" : "#f59e0b";
    ctx.beginPath();
    ctx.arc(sw.x, sw.y - 10, 7, 0, Math.PI * 2);
    ctx.fill();

    // Show "Press E" prompt when player is nearby
    const dist = Math.hypot(player.x + player.w / 2 - sw.x, player.y + player.h - sw.y);
    if (!sw.activated && dist < 52) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Press E", sw.x, sw.y - 24);
    }
    ctx.restore();
  }

  // Crystals collection
  for (const c of state.crystals) {
    if (c.collected) continue;
    const dx = player.x + player.w / 2 - c.x;
    const dy = player.y + player.h / 2 - c.y;
    if (Math.hypot(dx, dy) < c.r + 20) {
      c.collected = true;
      state.score += 150;
      spawnParticles(c.x, c.y, "#67e8f9", 12);
      playTone(780, 0.16, "sine", 0.08);
      updateHUD();
    }
  }

  // Enemies update
  for (const e of state.enemies) {
    if (!e.alive) continue;
    e.x += e.speed * e.dir;
    if (e.x <= e.minX) {
      e.x = e.minX;
      e.dir = 1;
    } else if (e.x + e.w >= e.maxX) {
      e.x = e.maxX - e.w;
      e.dir = -1;
    }

    if (rectOverlapFair(player, e, 5)) {
      // Stomp check
      if (player.vy > 0 && player.y + player.h - player.vy <= e.y + 14) {
        e.alive = false;
        player.vy = -9.5;
        state.score += 100;
        spawnParticles(e.x + e.w / 2, e.y + e.h / 2, "#a7f3d0", 14);
        playTone(520, 0.14, "triangle", 0.08);
        updateHUD();
      } else if (state.levelIndex === 1) {
    // Glowing Stone Bridge at the end of Level 2
    const bridgeX = portal.x - 95;
    const bridgeY = portal.y + portal.h - 14;
    const bridgeW = 155;

    ctx.fillStyle = allCollected ? "#475569" : "#334155";
    ctx.fillRect(bridgeX, bridgeY, bridgeW, 14);

    // Stone arch / destination pillars
    ctx.fillStyle = "#334155";
    ctx.fillRect(portal.x - 4, portal.y, 10, portal.h);
    ctx.fillRect(portal.x + portal.w - 6, portal.y, 10, portal.h);

    if (allCollected) {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);

      ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 6, portal.w - 12, portal.h - 6, [18, 18, 0, 0]);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);
    }
  } else {
        damagePlayer();
      }
    }
  }

  // Magical Light Trail (supports static trail or occasionally shifting trails)
  const activeTrail = lvl.trails
    ? lvl.trails[Math.floor(state.time / 4.5) % lvl.trails.length]
    : lvl.trail;
  if (activeTrail && activeTrail.length > 1) {
    ctx.save();
    ctx.strokeStyle = "rgba(167, 243, 208, 0.28)";
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.moveTo(activeTrail[0].x, activeTrail[0].y);
    for (let i = 1; i < activeTrail.length; i++) {
      ctx.lineTo(activeTrail[i].x, activeTrail[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < activeTrail.length; i++) {
      const pt = activeTrail[i];
      const pulse = 0.7 + 0.3 * Math.sin(state.time * 3 + i * 0.6);
      ctx.shadowColor = "#6ee7b7";
      ctx.shadowBlur = 14;
      ctx.fillStyle = `rgba(167, 243, 208, ${0.45 * pulse})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Moving obstacles update & collision
  for (const o of state.obstacles) {
    if (o.moveX) {
      o.x = o.baseX + Math.sin(state.time * o.speed) * o.moveX;
    }
    if (o.moveY) {
      o.y = o.baseY + Math.sin(state.time * o.speed) * o.moveY;
    }
    if (rectOverlapFair(player, o, 6)) {
      damagePlayer();
    }
  }

  // Portal check (unlocked when all crystals & switches are completed)
  const allCollected = state.crystals.every((c) => c.collected);
  const allSwitchesActivated = state.switches.every((s) => s.activated);

  // Trigger Level 3 Shrine Awakening animation once all switches are activated
  if (state.levelIndex === 2 && allSwitchesActivated && !state.shrineAwakened) {
    state.shrineAwakened = true;
    const sx = lvl.portal.x + lvl.portal.w / 2;
    const sy = lvl.portal.y + lvl.portal.h / 2;
    spawnParticles(sx, sy, "#fde047", 28);
    playTone(523, 0.22, "sine", 0.08);
    playTone(659, 0.28, "sine", 0.07);
    playTone(784, 0.36, "sine", 0.08);
  }

  // Continuous golden shrine particles when awakened
  if (state.levelIndex === 2 && state.shrineAwakened && state.frameCount % 6 === 0) {
    const sx = lvl.portal.x + Math.random() * lvl.portal.w;
    const sy = lvl.portal.y + lvl.portal.h - 10;
    state.particles.push({
      x: sx,
      y: sy,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -1.2 - Math.random() * 1.4,
      life: 32,
      maxLife: 32,
      color: "#fde047",
      size: 2.5 + Math.random() * 2.5
    });
  }

  if (allCollected && allSwitchesActivated && rectOverlap(player, lvl.portal)) {
    state.score += 300;
    updateHUD();
    playTone(880, 0.28, "sine", 0.09);
    if (state.levelIndex < LEVELS.length - 1) {
      levelCompleteTitle.textContent = `${lvl.name} Cleared!`;
      levelCompleteDesc.textContent = `Proceed to Level ${state.levelIndex + 2}: ${LEVELS[state.levelIndex + 1].name}.`;
      setOverlay("levelComplete");
    } else if (state.levelIndex === 1) {
    // Glowing Stone Bridge at the end of Level 2
    const bridgeX = portal.x - 95;
    const bridgeY = portal.y + portal.h - 14;
    const bridgeW = 155;

    ctx.fillStyle = allCollected ? "#475569" : "#334155";
    ctx.fillRect(bridgeX, bridgeY, bridgeW, 14);

    // Stone arch / destination pillars
    ctx.fillStyle = "#334155";
    ctx.fillRect(portal.x - 4, portal.y, 10, portal.h);
    ctx.fillRect(portal.x + portal.w - 6, portal.y, 10, portal.h);

    if (allCollected) {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);

      ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 6, portal.w - 12, portal.h - 6, [18, 18, 0, 0]);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);
    }
  } else {
      victoryStats.textContent = `You conquered all 3 realms with a final score of ${state.score}!`;
      setOverlay("victory");
    }
  }

  // Particles update
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }

  // Smooth camera follow
  const targetCam = Math.max(0, Math.min(lvl.worldWidth - canvas.width, player.x - canvas.width * 0.35));
  state.cameraX += (targetCam - state.cameraX) * 0.12;
}

function drawBackground(lvl) {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, lvl.skyTop);
  grad.addColorStop(1, lvl.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft magical light beams from canopy
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const bx = ((i * 290 - state.cameraX * 0.12) % (canvas.width + 260)) - 80;
    const beamGrad = ctx.createLinearGradient(bx, 0, bx + 90, canvas.height);
    beamGrad.addColorStop(0, "rgba(255, 255, 220, 0.08)");
    beamGrad.addColorStop(1, "rgba(255, 255, 220, 0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + 70, 0);
    ctx.lineTo(bx + 190, canvas.height);
    ctx.lineTo(bx + 40, canvas.height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Magical glowing orbs in the sky
  for (const orb of state.magicalLights) {
    const pulse = 0.65 + 0.35 * Math.sin(state.time * 1.4 + orb.phase);
    const ox = (orb.x - state.cameraX * 0.08 + canvas.width * 2) % canvas.width;
    const rad = ctx.createRadialGradient(ox, orb.y, 2, ox, orb.y, orb.r * pulse);
    rad.addColorStop(0, "rgba(255, 255, 255, 0.22)");
    rad.addColorStop(0.45, orb.color + "33");
    rad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(ox, orb.y, orb.r * pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  // Colourful parallax enchanted trees
  const canopyPalettes = [
    ["#10b981", "#34d399", "#2dd4bf"],
    ["#6366f1", "#818cf8", "#c084fc"],
    ["#f59e0b", "#fbbf24", "#fb7185"]
  ];
  const palette = canopyPalettes[state.levelIndex % canopyPalettes.length];

  for (let i = 0; i < 14; i++) {
    const tx = ((i * 210 - state.cameraX * 0.35) % (canvas.width + 260)) - 130;
    const th = 170 + (i % 3) * 55;
    // Trunk
    ctx.fillStyle = lvl.treeColor;
    ctx.fillRect(tx, canvas.height - th, 32, th);
    // Layered colourful canopy
    ctx.fillStyle = palette[i % palette.length] + "55";
    ctx.beginPath();
    ctx.arc(tx + 16, canvas.height - th, 56 + (i % 2) * 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette[(i + 1) % palette.length] + "44";
    ctx.beginPath();
    ctx.arc(tx - 10, canvas.height - th + 18, 38, 0, Math.PI * 2);
    ctx.arc(tx + 42, canvas.height - th + 18, 38, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glowing fireflies with soft halos
  for (const f of state.fireflies) {
    const alpha = 0.4 + 0.6 * Math.sin(state.time * 2.2 + f.phase);
    const fx = (f.x + Math.sin(state.time + f.phase) * 16 + canvas.width) % canvas.width;
    const fy = f.y + Math.cos(state.time * 0.9 + f.phase) * 10;

    ctx.save();
    ctx.globalAlpha = Math.max(0.15, alpha);
    ctx.shadowColor = f.color;
    ctx.shadowBlur = 12;
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function draw() {
  const lvl = LEVELS[state.levelIndex];
  drawBackground(lvl);

  ctx.save();
  ctx.translate(-state.cameraX, 0);

  // Platforms
  for (const p of state.platforms) {
    ctx.fillStyle = lvl.groundColor;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = lvl.grassColor;
    ctx.fillRect(p.x, p.y, p.w, 6);
  }

  // Forest floor decorations (grass, flowers, glowing mushrooms)
  for (const d of state.decorations) {
    if (d.type === "grass") {
      const sway = Math.sin(state.time * 2.5 + d.phase) * 2.5;
      ctx.strokeStyle = lvl.grassColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 3 + sway, d.y - d.h);
      ctx.moveTo(d.x + 3, d.y);
      ctx.lineTo(d.x + 5 + sway, d.y - d.h * 0.85);
      ctx.stroke();
    } else if (d.type === "flower") {
      const sway = Math.sin(state.time * 2 + d.phase) * 2;
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + sway, d.y - d.h);
      ctx.stroke();

      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x + sway, d.y - d.h, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(d.x + sway, d.y - d.h, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (d.type === "stone") {
      ctx.save();
      ctx.shadowColor = "#fbbf24";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#57534e";
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size * 0.6, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#fde68a";
      ctx.beginPath();
      ctx.arc(d.x, d.y - d.size * 0.25, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (d.type === "mushroom") {
      // Stem
      ctx.fillStyle = "#fef3c7";
      ctx.fillRect(d.x - 2.5, d.y - d.size * 0.65, 5, d.size * 0.65);
      // Glowing cap
      ctx.save();
      ctx.shadowColor = d.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y - d.size * 0.65, d.size * 0.7, Math.PI, 0);
      ctx.fill();
      ctx.restore();
      // Spots
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(d.x - 2.5, d.y - d.size * 0.85, 1.3, 0, Math.PI * 2);
      ctx.arc(d.x + 2.5, d.y - d.size * 0.8, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Magical Light Trail (supports static trail or occasionally shifting trails)
  const activeTrail = lvl.trails
    ? lvl.trails[Math.floor(state.time / 4.5) % lvl.trails.length]
    : lvl.trail;
  if (activeTrail && activeTrail.length > 1) {
    ctx.save();
    ctx.strokeStyle = "rgba(167, 243, 208, 0.28)";
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.moveTo(activeTrail[0].x, activeTrail[0].y);
    for (let i = 1; i < activeTrail.length; i++) {
      ctx.lineTo(activeTrail[i].x, activeTrail[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < activeTrail.length; i++) {
      const pt = activeTrail[i];
      const pulse = 0.7 + 0.3 * Math.sin(state.time * 3 + i * 0.6);
      ctx.shadowColor = "#6ee7b7";
      ctx.shadowBlur = 14;
      ctx.fillStyle = `rgba(167, 243, 208, ${0.45 * pulse})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Portal / Magical Wooden Gate (Level 1) / Stone Bridge (Level 2) / Ancient Shrine (Level 3)
  const allCollected = state.crystals.every((c) => c.collected);
  const allSwitchesActivated = state.switches.every((s) => s.activated);
  const shrineReady = allCollected && allSwitchesActivated;
  const portal = lvl.portal;
  ctx.save();
  if (state.levelIndex === 0) {
    // Small magical wooden gate
    ctx.fillStyle = "#5c3a21";
    ctx.beginPath();
    ctx.roundRect(portal.x - 4, portal.y - 6, portal.w + 8, portal.h + 6, [24, 24, 0, 0]);
    ctx.fill();

    if (allCollected) {
      // Open gate revealing glowing magical passage
      const gateGlow = ctx.createRadialGradient(
        portal.x + portal.w / 2,
        portal.y + portal.h / 2,
        4,
        portal.x + portal.w / 2,
        portal.y + portal.h / 2,
        42
      );
      gateGlow.addColorStop(0, "rgba(167, 243, 208, 0.95)");
      gateGlow.addColorStop(0.6, "rgba(52, 211, 153, 0.45)");
      gateGlow.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = gateGlow;
      ctx.beginPath();
      ctx.roundRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 4, [18, 18, 0, 0]);
      ctx.fill();
    } else if (state.levelIndex === 1) {
    // Glowing Stone Bridge at the end of Level 2
    const bridgeX = portal.x - 95;
    const bridgeY = portal.y + portal.h - 14;
    const bridgeW = 155;

    ctx.fillStyle = allCollected ? "#475569" : "#334155";
    ctx.fillRect(bridgeX, bridgeY, bridgeW, 14);

    // Stone arch / destination pillars
    ctx.fillStyle = "#334155";
    ctx.fillRect(portal.x - 4, portal.y, 10, portal.h);
    ctx.fillRect(portal.x + portal.w - 6, portal.y, 10, portal.h);

    if (allCollected) {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);

      ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 6, portal.w - 12, portal.h - 6, [18, 18, 0, 0]);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);
    }
  } else {
      // Closed wooden doors with planks
      ctx.fillStyle = "#7c4d2b";
      ctx.beginPath();
      ctx.roundRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 4, [18, 18, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = "#3e2723";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(portal.x + portal.w / 2, portal.y + 4);
      ctx.lineTo(portal.x + portal.w / 2, portal.y + portal.h);
      ctx.stroke();
    }
  } else if (state.levelIndex === 1) {
    // Glowing Stone Bridge at the end of Level 2
    const bridgeX = portal.x - 95;
    const bridgeY = portal.y + portal.h - 14;
    const bridgeW = 155;

    ctx.fillStyle = allCollected ? "#475569" : "#334155";
    ctx.fillRect(bridgeX, bridgeY, bridgeW, 14);

    // Stone arch / destination pillars
    ctx.fillStyle = "#334155";
    ctx.fillRect(portal.x - 4, portal.y, 10, portal.h);
    ctx.fillRect(portal.x + portal.w - 6, portal.y, 10, portal.h);

    if (allCollected) {
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);

      ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 6, portal.w - 12, portal.h - 6, [18, 18, 0, 0]);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(bridgeX, bridgeY, bridgeW, 14);
    }
  } else {
    // Ancient Shrine at the end of Level 3
    ctx.fillStyle = "#44403c";
    ctx.fillRect(portal.x - 8, portal.y + 10, 12, portal.h - 10);
    ctx.fillRect(portal.x + portal.w - 4, portal.y + 10, 12, portal.h - 10);

    // Shrine roof / pediment
    ctx.fillStyle = "#57534e";
    ctx.beginPath();
    ctx.moveTo(portal.x - 16, portal.y + 12);
    ctx.lineTo(portal.x + portal.w / 2, portal.y - 16);
    ctx.lineTo(portal.x + portal.w + 16, portal.y + 12);
    ctx.closePath();
    ctx.fill();

    if (allSwitchesActivated || shrineReady) {
      const cx = portal.x + portal.w / 2;
      const cy = portal.y + portal.h / 2;
      const pulse = 0.85 + 0.15 * Math.sin(state.time * 4);

      // Golden awakening aura
      const aura = ctx.createRadialGradient(cx, cy, 6, cx, cy, 68 * pulse);
      aura.addColorStop(0, "rgba(254, 240, 138, 0.7)");
      aura.addColorStop(0.5, "rgba(251, 191, 36, 0.3)");
      aura.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 68 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Rotating magical circles
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(state.time * 0.9);
      ctx.strokeStyle = "rgba(253, 224, 71, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-state.time * 1.6);
      ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.shadowColor = "#fbbf24";
      ctx.shadowBlur = 20;
      ctx.fillStyle = shrineReady ? "rgba(251, 191, 36, 0.52)" : "rgba(251, 191, 36, 0.25)";
      ctx.beginPath();
      ctx.roundRect(portal.x + 6, portal.y + 14, portal.w - 12, portal.h - 14, [14, 14, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(120, 113, 108, 0.25)";
      ctx.fillRect(portal.x + 6, portal.y + 14, portal.w - 12, portal.h - 14);
    }
  }
  ctx.restore();

  // Shrine Switches (Level 3 Puzzle)
  for (const sw of state.switches) {
    ctx.save();
    ctx.fillStyle = "#44403c";
    ctx.fillRect(sw.x - 10, sw.y - 6, 20, 6);

    ctx.shadowColor = sw.activated ? "#34d399" : "#fbbf24";
    ctx.shadowBlur = sw.activated ? 16 : 8;
    ctx.fillStyle = sw.activated ? "#34d399" : "#f59e0b";
    ctx.beginPath();
    ctx.arc(sw.x, sw.y - 10, 7, 0, Math.PI * 2);
    ctx.fill();

    // Show "Press E" prompt when player is nearby
    const dist = Math.hypot(player.x + player.w / 2 - sw.x, player.y + player.h - sw.y);
    if (!sw.activated && dist < 52) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Press E", sw.x, sw.y - 24);
    }
    ctx.restore();
  }

  // Crystals
  for (const c of state.crystals) {
    if (c.collected) continue;
    const cy = c.y + Math.sin(state.time * 3 + c.bobOffset) * 5;
    ctx.save();
    ctx.translate(c.x, cy);
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 13);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Enemies
  for (const e of state.enemies) {
    if (!e.alive) continue;
    ctx.fillStyle = e.type === "slime" ? "#a855f7" : e.type === "wisp" ? "#60a5fa" : "#ef4444";
    ctx.beginPath();
    ctx.roundRect(e.x, e.y, e.w, e.h, 8);
    ctx.fill();
    // Eyes
    ctx.fillStyle = "#ffffff";
    const eyeOffset = e.dir > 0 ? 18 : 6;
    ctx.fillRect(e.x + eyeOffset, e.y + 8, 5, 5);
    ctx.fillRect(e.x + eyeOffset + 7, e.y + 8, 5, 5);
  }

  // Moving Obstacles (Shadow Orbs)
  for (const o of state.obstacles) {
    ctx.save();
    const ox = o.x + o.w / 2;
    const oy = o.y + o.h / 2;
    ctx.shadowColor = "#c084fc";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#581c87";
    ctx.beginPath();
    ctx.arc(ox, oy, o.w / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e879f9";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Sparks
  for (const s of state.sparks) {
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Player: Small Forest Explorer carrying a glowing lantern
  if (player.invulnTimer % 6 < 4) {
    const cx = player.x + player.w / 2;
    const isMoving = Math.abs(player.vx) > 0.4;
    const walkBob = isMoving && player.onGround ? Math.sin(state.time * 12) * 2.5 : 0;

    // Boots
    ctx.fillStyle = "#451a03";
    ctx.fillRect(player.x + 6, player.y + player.h - 8 + walkBob, 7, 8);
    ctx.fillRect(player.x + player.w - 13, player.y + player.h - 8 - walkBob, 7, 8);

    // Explorer Tunic / Cloak
    ctx.fillStyle = "#059669";
    ctx.beginPath();
    ctx.roundRect(player.x + 4, player.y + 15, player.w - 8, player.h - 21, 5);
    ctx.fill();

    // Satchel strap
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(player.x + 6, player.y + 17);
    ctx.lineTo(player.x + player.w - 6, player.y + 32);
    ctx.stroke();

    // Face
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(cx, player.y + 12, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // Explorer Hat
    ctx.fillStyle = "#065f46";
    ctx.beginPath();
    ctx.arc(cx, player.y + 9, 10, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(cx - 13, player.y + 8, 26, 3.5);

    // Eyes
    ctx.fillStyle = "#1e293b";
    const eyeX = player.facing > 0 ? cx + 2 : cx - 6;
    ctx.fillRect(eyeX, player.y + 10, 2.5, 3);

    // Arm & Glowing Lantern
    const handX = player.facing > 0 ? player.x + player.w + 4 : player.x - 4;
    const handY = player.y + 24 + walkBob * 0.5;

    ctx.strokeStyle = "#047857";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + player.facing * 6, player.y + 20);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    // Lantern handle & housing
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(handX, handY);
    ctx.lineTo(handX, handY + 5);
    ctx.stroke();

    // Lantern radial glow
    const lanternGlow = ctx.createRadialGradient(handX, handY + 9, 2, handX, handY + 9, 34);
    lanternGlow.addColorStop(0, "rgba(254, 240, 138, 0.75)");
    lanternGlow.addColorStop(0.45, "rgba(251, 191, 36, 0.28)");
    lanternGlow.addColorStop(1, "rgba(251, 191, 36, 0)");
    ctx.fillStyle = lanternGlow;
    ctx.beginPath();
    ctx.arc(handX, handY + 9, 34, 0, Math.PI * 2);
    ctx.fill();

    // Lantern core
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(handX - 3.5, handY + 5, 7, 8);
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(handX - 3.5, handY + 5, 7, 8);
  }

  // Particles
  for (const pt of state.particles) {
    ctx.globalAlpha = pt.life / pt.maxLife;
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Input Listeners
window.addEventListener("keydown", (e) => {
  state.keys[e.code] = true;
  if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
    e.preventDefault();
  }
  if (e.code === "KeyR" && state.mode === "playing") {
    loadLevel(state.levelIndex);
  }
  if (e.code === "KeyE" && state.mode === "playing") {
    for (const sw of state.switches) {
      if (sw.activated) continue;
      const dist = Math.hypot(player.x + player.w / 2 - sw.x, player.y + player.h - sw.y);
      if (dist < 52) {
        sw.activated = true;
        state.score += 100;
        spawnParticles(sw.x, sw.y - 10, "#34d399", 14);
        playTone(720, 0.18, "sine", 0.08);
        updateHUD();
        break;
      }
    }
  }
});

window.addEventListener("keyup", (e) => {
  state.keys[e.code] = false;
});

// UI Buttons
document.getElementById("startBtn").addEventListener("click", () => {
  state.score = 0;
  state.elapsedSeconds = 0;
  state.frameCount = 0;
  loadLevel(0);
  setOverlay("playing");
});

document.getElementById("nextLevelBtn").addEventListener("click", () => {
  loadLevel(state.levelIndex + 1);
  setOverlay("playing");
});

document.getElementById("retryBtn").addEventListener("click", () => {
  loadLevel(state.levelIndex);
  setOverlay("playing");
});

document.getElementById("playAgainBtn").addEventListener("click", () => {
  state.score = 0;
  state.elapsedSeconds = 0;
  state.frameCount = 0;
  loadLevel(0);
  setOverlay("playing");
});

// Initialize Level 1 in background and start loop
loadLevel(0);
setOverlay("start");
gameLoop();
