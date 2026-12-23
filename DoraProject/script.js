/* =========================================================
   NeuroSync X — Interactive Logic (MindSync & Task Manager)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // ---------- HUD Live Clock ----------
  const hudClockEl = document.getElementById("hudClock");

  function updateHudClock() {
    const now = new Date();
    hudClockEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  }

  updateHudClock();
  setInterval(updateHudClock, 1000);

  // ---------- MindSync Focus Timer ----------
  const timerDisplay = document.getElementById("timerDisplay");
  const focusZonePanel = document.querySelector(".focus-zone");
  const timerStatusBadge = document.getElementById("timerStatusBadge");
  const sessionLabel = document.getElementById("sessionLabel");
  const progressCircle = document.getElementById("timerProgressCircle");
  const startFocusBtn = document.getElementById("startFocusBtn");
  const pauseFocusBtn = document.getElementById("pauseFocusBtn");
  const resetFocusBtn = document.getElementById("resetFocusBtn");
  const presetButtons = document.querySelectorAll(".preset-btn");
  const completedCyclesEl = document.getElementById("completedCyclesCount");

  const RING_RADIUS = 96;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  progressCircle.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
  progressCircle.style.strokeDashoffset = "0";

  let selectedMinutes = 25;
  let totalSeconds = selectedMinutes * 60;
  let remainingSeconds = totalSeconds;
  let timerInterval = null;
  let isRunning = false;
  let completedCycles = Number(localStorage.getItem("neurosync_cycles")) || 0;
  completedCyclesEl.textContent = completedCycles;

  const PRESET_NAMES = {
    15: "Quick Sync Protocol",
    25: "Deep Focus Protocol",
    45: "Neural Sprint Protocol",
    60: "Hyperflow Protocol",
  };

  /**
   * Formats seconds as MM:SS and updates the digital readout + SVG ring.
   */
  function renderTimer() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    const fraction = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
    const offset = RING_CIRCUMFERENCE * (1 - fraction);
    progressCircle.style.strokeDashoffset = `${offset}`;
  }

  /**
   * Updates the status badge styling and label.
   */
  function setTimerStatus(mode, text) {
    timerStatusBadge.className = `status-badge status-${mode}`;
    timerStatusBadge.textContent = text;
  }

  /**
   * Plays a subtle futuristic chime using Web Audio API on completion.
   */
  function playCompletionChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.11);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.11 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.11);
        osc.stop(ctx.currentTime + idx * 0.11 + 0.36);
      });
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  function startFocusTimer() {
    if (isRunning) return;
    if (remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
    }

    isRunning = true;
    focusZonePanel?.classList.add("is-syncing");
    startFocusBtn.disabled = true;
    pauseFocusBtn.disabled = false;
    setTimerStatus("active", "SYNCING");

    timerInterval = setInterval(() => {
      remainingSeconds -= 1;
      renderTimer();

      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        isRunning = false;
        focusZonePanel?.classList.remove("is-syncing");
        startFocusBtn.disabled = false;
        pauseFocusBtn.disabled = true;
        setTimerStatus("complete", "COMPLETE");

        completedCycles += 1;
        localStorage.setItem("neurosync_cycles", String(completedCycles));
        completedCyclesEl.textContent = completedCycles;
        playCompletionChime();
      }
    }, 1000);
  }

  function pauseFocusTimer() {
    if (!isRunning) return;
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    focusZonePanel?.classList.remove("is-syncing");
    startFocusBtn.disabled = false;
    pauseFocusBtn.disabled = true;
    setTimerStatus("paused", "PAUSED");
  }

  function resetFocusTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    focusZonePanel?.classList.remove("is-syncing");
    totalSeconds = selectedMinutes * 60;
    remainingSeconds = totalSeconds;
    startFocusBtn.disabled = false;
    pauseFocusBtn.disabled = true;
    setTimerStatus("standby", "STANDBY");
    renderTimer();
  }

  startFocusBtn.addEventListener("click", startFocusTimer);
  pauseFocusBtn.addEventListener("click", pauseFocusTimer);
  resetFocusBtn.addEventListener("click", resetFocusTimer);

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedMinutes = Number(btn.dataset.minutes);
      sessionLabel.textContent = PRESET_NAMES[selectedMinutes] || "Custom Focus Protocol";
      resetFocusTimer();
    });
  });

  renderTimer();

  // ---------- Smart Task Manager ----------
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const emptyTaskState = document.getElementById("emptyTaskState");
  const taskCounterBadge = document.getElementById("taskCounterBadge");
  const taskProgressBar = document.getElementById("taskProgressBar");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const clearCompletedBtn = document.getElementById("clearCompletedBtn");

  let currentFilter = "all";
  let tasks = [];

  try {
    const saved = localStorage.getItem("neurosync_tasks");
    tasks = saved ? JSON.parse(saved) : [];
  } catch {
    tasks = [];
  }

  function saveTasks() {
    localStorage.setItem("neurosync_tasks", JSON.stringify(tasks));
  }

  function updateTaskStats() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    taskCounterBadge.textContent = `${completed} / ${total} DONE`;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    taskProgressBar.style.width = `${pct}%`;
  }

  function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter((task) => {
      if (currentFilter === "pending") return !task.completed;
      if (currentFilter === "completed") return task.completed;
      return true;
    });

    if (filteredTasks.length === 0) {
      emptyTaskState.classList.remove("hidden");
    } else {
      emptyTaskState.classList.add("hidden");
    }

    filteredTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = `task-item${task.completed ? " completed" : ""}`;
      li.dataset.id = task.id;

      const leftDiv = document.createElement("div");
      leftDiv.className = "task-left";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "task-toggle";
      toggleBtn.setAttribute(
        "aria-label",
        task.completed ? `Mark "${task.text}" as pending` : `Mark "${task.text}" as completed`
      );
      toggleBtn.textContent = task.completed ? "✓" : "";
      toggleBtn.addEventListener("click", () => toggleTask(task.id));

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      leftDiv.append(toggleBtn, span);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "task-actions";

      const stateTag = document.createElement("span");
      stateTag.className = "task-state-tag";
      stateTag.textContent = task.completed ? "Done" : "Pending";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => deleteTask(task.id));

      actionsDiv.append(stateTag, deleteBtn);
      li.append(leftDiv, actionsDiv);
      taskList.appendChild(li);
    });

    updateTaskStats();
  }

  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    tasks.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      completed: false,
    });

    saveTasks();
    renderTasks();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
  }

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      currentFilter = tab.dataset.filter;
      renderTasks();
    });
  });

  clearCompletedBtn.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
  });

  renderTasks();
});
