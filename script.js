const breakLengthEl = document.getElementById("break-length");
const sessionLengthEl = document.getElementById("session-length");
const timerLabelEl = document.getElementById("timer-label");
const timeLeftEl = document.getElementById("time-left");
const beepEl = document.getElementById("beep");

let breakLength = 5;
let sessionLength = 25;
let timeLeft = 25 * 60;
let mode = "Session";
let isRunning = false;
let timerId = null;

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function render() {
  breakLengthEl.textContent = breakLength;
  sessionLengthEl.textContent = sessionLength;
  timerLabelEl.textContent = mode;
  timeLeftEl.textContent = formatTime(timeLeft);
}

function playBeep() {
  beepEl.currentTime = 0;
  const playPromise = beepEl.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function tick() {
  if (timeLeft > 0) {
    timeLeft -= 1;
    if (timeLeft === 0) {
      playBeep();
    }
  } else {
    if (mode === "Session") {
      mode = "Break";
      timeLeft = breakLength * 60;
    } else {
      mode = "Session";
      timeLeft = sessionLength * 60;
    }
  }
  render();
}

function toggleStartStop() {
  if (isRunning) {
    clearInterval(timerId);
    timerId = null;
    isRunning = false;
  } else {
    isRunning = true;
    timerId = setInterval(tick, 1000);
  }
}

function handleReset() {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  breakLength = 5;
  sessionLength = 25;
  mode = "Session";
  timeLeft = 25 * 60;
  beepEl.pause();
  beepEl.currentTime = 0;
  render();
}

function adjustBreak(delta) {
  if (isRunning) return;
  const next = breakLength + delta;
  if (next < 1 || next > 60) return;
  breakLength = next;
  if (mode === "Break") {
    timeLeft = breakLength * 60;
  }
  render();
}

function adjustSession(delta) {
  if (isRunning) return;
  const next = sessionLength + delta;
  if (next < 1 || next > 60) return;
  sessionLength = next;
  if (mode === "Session") {
    timeLeft = sessionLength * 60;
  }
  render();
}

document.getElementById("break-decrement").addEventListener("click", () => adjustBreak(-1));
document.getElementById("break-increment").addEventListener("click", () => adjustBreak(1));
document.getElementById("session-decrement").addEventListener("click", () => adjustSession(-1));
document.getElementById("session-increment").addEventListener("click", () => adjustSession(1));
document.getElementById("start_stop").addEventListener("click", toggleStartStop);
document.getElementById("reset").addEventListener("click", handleReset);

render();
