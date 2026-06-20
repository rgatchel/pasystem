let currentAudio = null;

// ----------------------------
// DATA
// ----------------------------

const walkups = [];

for (let i = 1; i <= 26; i++) {
  walkups.push({
    name: "Player " + i,
    file: "sounds/Walkout" + i + ".mp3",
    color: "#1f6feb"
  });
}

let battingOrder = [];
let currentIndex = 0;
let innings = {};

function saveBattingOrder() {
  const text = document.getElementById("battingOrder").value;

  battingOrder = text
    .split("\n")
    .map(line => line.split(",")[1]?.trim())
    .filter(Boolean);

  currentIndex = 0;

  updateNextBatter();
}
function saveInnings() {
  innings = {
    1: document.getElementById("inning1").value,
    2: document.getElementById("inning2").value,
    3: document.getElementById("inning3").value,
    4: document.getElementById("inning4").value,
    5: document.getElementById("inning5").value,
    6: document.getElementById("inning6").value,
  };

  alert("Innings saved!");
}
function updateNextBatter() {
  const display = document.getElementById("nextBatter");

  if (battingOrder.length === 0) {
    display.innerText = "Next: Not Set";
    return;
  }

  display.innerText = "Next: " + battingOrder[currentIndex];
}
function advanceBatter() {
  if (battingOrder.length === 0) return;

  currentIndex++;

  if (currentIndex >= battingOrder.length) {
    currentIndex = 0;
  }

  updateNextBatter();
}
const announcements = [
  { name: "End of Game", file: "sounds/Announcements/endofgame.mp3", color: "#ef4444" },
  { name: "Start (No Stand)", file: "sounds/Announcements/startnostand.mp3", color: "#f59e0b" },
  { name: "Start (With Stand)", file: "sounds/Announcements/startwithstand.mp3", color: "#22c55e" },
  { name: "Volunteer", file: "sounds/Announcements/volunteer.mp3", color: "#a855f7" }
];

const promo = [
  { name: "Worth", file: "sounds/Promo/worth.mp3", color: "#eab308" },
  { name: "Grand Slam", file: "sounds/Promo/grandslam.mp3", color: "#f97316" },
  { name: "Concession", file: "sounds/Promo/concessionstand.mp3", color: "#22c55e" }
];

// ----------------------------
// RENDER
// ----------------------------

function createButtons(containerId, items) {
  const container = document.getElementById(containerId);

  items.forEach(item => {
    const btn = document.createElement("button");
    btn.innerText = item.name;
    btn.style.background = item.color;

    btn.onclick = () => playSound(item.file);

    container.appendChild(btn);
  });
}
function toggleAdmin() {
  const panel = document.getElementById("adminPanel");

  if (panel.classList.contains("hidden")) {
    panel.classList.remove("hidden");
  } else {
    panel.classList.add("hidden");
  }
}
// ----------------------------
// AUDIO
// ----------------------------

function playSound(file) {
  stopSound();

  currentAudio = new Audio(file);

  const volume = document.getElementById("volume").value;
  currentAudio.volume = volume;

  currentAudio.play();
}

function stopSound() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

// ----------------------------
// FULLSCREEN MODE
// ----------------------------

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
    document.getElementById("lockBtn").innerText = "🔓 Exit Full Screen";
  } else {
    document.exitFullscreen();
    document.getElementById("lockBtn").innerText = "🔒 Full Screen";
  }
}

// ESC to exit
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.fullscreenElement) {
    document.exitFullscreen();
    document.getElementById("lockBtn").innerText = "🔒 Full Screen";
  }
});

// ----------------------------
// INIT
// ----------------------------

createButtons("walkups", walkups);
createButtons("announcements", announcements);
createButtons("promo", promo);