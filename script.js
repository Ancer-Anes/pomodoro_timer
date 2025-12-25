/* -------- TEST DURATIONS -------- */
const FOCUS_TIME = 2 * 60;
const BREAK_TIME = 1 * 60;

/* -------- ELEMENTS -------- */
const timeDisplay = document.getElementById("timeDisplay");
const timerLabel = document.getElementById("timerLabel");
const ring = document.querySelector(".ring-progress");
const completedEl = document.getElementById("completedCount");

const toggleBtn = document.getElementById("toggleBtn");
const resetBtn = document.getElementById("resetBtn");

/* -------- STATE -------- */
let timeLeft = FOCUS_TIME;
let isFocus = true;
let completed = 0;
let running = false;
let interval = null;

const FULL_DASH = 817;

/* -------- HELPERS -------- */
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function updateUI() {
  timeDisplay.textContent = formatTime(timeLeft);

  const total = isFocus ? FOCUS_TIME : BREAK_TIME;
  ring.style.strokeDashoffset = FULL_DASH * (1 - timeLeft / total);
}

function switchMode() {
  isFocus = !isFocus;

  if (isFocus) {
    timeLeft = FOCUS_TIME;
    timerLabel.textContent = "FOCUS";
    document.body.className = "focus-mode";
  } else {
    timeLeft = BREAK_TIME;
    timerLabel.textContent = "BREAK";
    document.body.className = "break-mode";
  }

  ring.style.strokeDashoffset = 0;
}

/* -------- TIMER -------- */
function startTimer() {
  interval = setInterval(() => {
    timeLeft--;
    updateUI();

    if (timeLeft <= 0) {
      clearInterval(interval);
      interval = null;
      running = false;

      if (!isFocus) {
        completed++;
        completedEl.textContent = completed;
      }

      switchMode();
      updateUI();
      toggleBtn.textContent = "▶ START";
    }
  }, 1000);
}

/* -------- BUTTONS -------- */
toggleBtn.addEventListener("click", () => {
  if (!running) {
    running = true;
    toggleBtn.textContent = "⏸ PAUSE";
    startTimer();
  } else {
    running = false;
    clearInterval(interval);
    interval = null;
    toggleBtn.textContent = "▶ CONTINUE";
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  running = false;

  isFocus = true;
  timeLeft = FOCUS_TIME;
  completed = 0;

  document.body.className = "focus-mode";
  timerLabel.textContent = "FOCUS";
  completedEl.textContent = completed;
  toggleBtn.textContent = "▶ START";

  ring.style.strokeDashoffset = 0;
  updateUI();
});

/* -------- INIT -------- */
updateUI();


