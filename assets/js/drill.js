(function () {
  var root = document.getElementById("cfso-drill");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.drill.v1";
  var STEPS = ["make", "hide", "fetch", "open", "log"];
  var BACKUP_LABELS = {
    usb: "USB stick",
    external: "external drive",
    cloud: "family cloud",
    relative: "relative's copy"
  };
  var QUESTIONS = [
    {
      prompt: "What actually proves a backup works?",
      choices: [
        "Copying a file back from the spare copy and opening it to read or view it.",
        "The drive is plugged in and the folder name looks right.",
        "A sticker on the drive says the backup was made in March."
      ],
      answer: 0,
      yes: "Yes! The file comes back and opens. That is the whole proof. A label is only a wish.",
      hint: "Try again. Proof means a file comes back and you open it."
    },
    {
      prompt: "Why move the test file to a HOLD-SAFE folder instead of deleting a real photo?",
      choices: [
        "So you can practice a restore without risking anything irreplaceable.",
        "So the drill feels more exciting and a bit dangerous.",
        "So the computer runs faster while you test."
      ],
      answer: 0,
      yes: "Yes! HOLD-SAFE keeps the real file alive while the practice file plays hide-and-seek.",
      hint: "Try again. The drill should never put a real memory in danger."
    }
  ];

  var state = {
    steps: {},
    quiz: false,
    backup: "",
    ticks: { found: false, copied: false, opened: false },
    stampedAt: ""
  };
  var questionIndex = 0;
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var progressBox = document.getElementById("cfso-progress");
  var stepCount = document.getElementById("step-count");
  var stepsDoneNote = document.getElementById("steps-done-note");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var badgeLock = document.getElementById("badge-lock");
  var badgeWin = document.getElementById("badge-win");
  var backupButtons = root.querySelectorAll("#stamp-backups .chip");
  var tickInputs = root.querySelectorAll(".stamp-tick input[data-tick]");
  var stampButton = document.getElementById("stamp-button");
  var stampHint = document.getElementById("stamp-hint");
  var stampResult = document.getElementById("stamp-result");
  var stampDate = document.getElementById("stamp-date");
  var stampDetail = document.getElementById("stamp-detail");
  var stampReset = document.getElementById("stamp-reset");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        backup: state.backup,
        ticks: state.ticks,
        stampedAt: state.stampedAt
      }));
    } catch (err) {
      /* The page still works if this browser blocks storage. */
    }
  }

  function tick(key) {
    if (!progressBox) {
      return;
    }
    var input = progressBox.querySelector('input[data-key="' + key + '"]');
    if (!input || input.checked) {
      return;
    }
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function applyPointTicks() {
    if (state.quiz) {
      tick("quiz");
      tick("done");
    }
  }

  function renderBar() {
    var boxes = progressBox ? progressBox.querySelectorAll("input[type=checkbox]") : [];
    var n = 0;
    var i;
    for (i = 0; i < boxes.length; i += 1) {
      if (boxes[i].checked) {
        n += 1;
      }
    }
    var label = n + " of 4 checks. " + n * 5 + " / 20 XP.";
    if (barFill) {
      barFill.style.width = (n / 4) * 100 + "%";
    }
    if (bar) {
      bar.setAttribute("aria-valuenow", String(n));
      bar.setAttribute("aria-valuetext", label);
    }
    if (barLabel) {
      barLabel.textContent = label;
    }
  }

  function renderSteps() {
    var done = 0;
    STEPS.forEach(function (id) {
      var card = root.querySelector('.step-card[data-step="' + id + '"]');
      if (!card) {
        return;
      }
      var button = card.querySelector(".step-done");
      var on = !!state.steps[id];
      if (on) {
        done += 1;
      }
      card.classList.toggle("is-done", on);
      if (!button) {
        return;
      }
      button.setAttribute("aria-pressed", on ? "true" : "false");
      if (button.getAttribute("data-label") === null) {
        button.setAttribute("data-label", button.textContent);
      }
      button.textContent = on ? "Done" : button.getAttribute("data-label");
    });
    if (stepCount) {
      stepCount.textContent = done + " of " + STEPS.length + " steps done.";
    }
    if (stepsDoneNote) {
      stepsDoneNote.hidden = done !== STEPS.length;
    }
  }

  function allTicksOn() {
    return state.ticks.found && state.ticks.copied && state.ticks.opened;
  }

  function formatStamp(iso) {
    var date = iso ? new Date(iso) : new Date();
    if (isNaN(date.getTime())) {
      date = new Date();
    }
    try {
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch (err) {
      return String(date).slice(0, 15);
    }
  }

  function renderStamp() {
    var i;
    for (i = 0; i < backupButtons.length; i += 1) {
      var chip = backupButtons[i];
      chip.setAttribute("aria-pressed", chip.getAttribute("data-backup") === state.backup ? "true" : "false");
    }
    for (i = 0; i < tickInputs.length; i += 1) {
      tickInputs[i].checked = !!state.ticks[tickInputs[i].getAttribute("data-tick")];
    }
    var ready = !!state.backup && allTicksOn();
    if (stampButton) {
      stampButton.disabled = !ready;
    }
    if (stampHint) {
      stampHint.hidden = ready;
    }
    if (state.stampedAt && stampResult) {
      stampResult.hidden = false;
      if (stampDate) {
        stampDate.textContent = "Tested and opened on " + formatStamp(state.stampedAt);
      }
      if (stampDetail) {
        var name = BACKUP_LABELS[state.backup] || "backup";
        stampDetail.textContent = "You restored one file from your " + name + " and read it out loud. That backup is proven.";
      }
    } else if (stampResult) {
      stampResult.hidden = true;
    }
  }

  function setFeedback(kind, text) {
    if (!quizFeedback) {
      return;
    }
    quizFeedback.className = "quiz-feedback is-" + kind;
    quizFeedback.textContent = "";
    var line = document.createElement("div");
    line.className = "mascot-line";
    var img = document.createElement("img");
    img.src = mascotSrc;
    img.width = 72;
    img.height = 72;
    img.alt = "";
    var speech = document.createElement("p");
    speech.className = "speech";
    speech.textContent = text;
    line.appendChild(img);
    line.appendChild(speech);
    quizFeedback.appendChild(line);
  }

  function renderQuestion() {
    var item = QUESTIONS[questionIndex];
    if (!item || !quizPrompt || !quizOptions) {
      return;
    }
    if (quizCount) {
      quizCount.textContent = "Question " + (questionIndex + 1) + " of " + QUESTIONS.length;
    }
    quizPrompt.textContent = item.prompt;
    quizOptions.textContent = "";
    if (quizFeedback) {
      quizFeedback.textContent = "";
      quizFeedback.className = "quiz-feedback";
    }
    if (quizNext) {
      quizNext.hidden = true;
      quizNext.textContent = questionIndex + 1 === QUESTIONS.length ? "Unlock the Cadet check" : "Next question";
    }
    item.choices.forEach(function (choice, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = choice;
      button.addEventListener("click", function () {
        onChoice(index);
      });
      quizOptions.appendChild(button);
    });
  }

  function onChoice(index) {
    var item = QUESTIONS[questionIndex];
    var buttons = quizOptions.querySelectorAll("button");
    if (!item || !buttons[index] || buttons[index].disabled) {
      return;
    }
    if (index !== item.answer) {
      buttons[index].classList.add("is-wrong");
      setFeedback("no", item.hint);
      return;
    }
    var i;
    for (i = 0; i < buttons.length; i += 1) {
      buttons[i].disabled = true;
    }
    buttons[index].classList.add("is-right");
    setFeedback("yes", item.yes);
    if (quizNext) {
      quizNext.hidden = false;
      quizNext.focus();
    }
  }

  function showPassed() {
    if (quizApp) {
      quizApp.hidden = true;
    }
    if (quizPassed) {
      quizPassed.hidden = false;
    }
    if (badgeLock) {
      badgeLock.hidden = true;
    }
    if (badgeWin) {
      badgeWin.hidden = false;
    }
  }

  root.querySelectorAll(".step-done").forEach(function (button) {
    button.addEventListener("click", function () {
      var card = button.closest(".step-card");
      var id = card ? card.getAttribute("data-step") : null;
      if (!id) {
        return;
      }
      if (state.steps[id]) {
        delete state.steps[id];
      } else {
        state.steps[id] = true;
      }
      renderSteps();
      persist();
    });
  });

  for (var c = 0; c < backupButtons.length; c += 1) {
    backupButtons[c].addEventListener("click", function () {
      var value = this.getAttribute("data-backup") || "";
      state.backup = state.backup === value ? "" : value;
      renderStamp();
      persist();
    });
  }

  for (var t = 0; t < tickInputs.length; t += 1) {
    tickInputs[t].addEventListener("change", function () {
      var key = this.getAttribute("data-tick");
      if (!key) {
        return;
      }
      state.ticks[key] = !!this.checked;
      renderStamp();
      persist();
    });
  }

  if (stampButton) {
    stampButton.addEventListener("click", function () {
      if (!state.backup || !allTicksOn()) {
        return;
      }
      state.stampedAt = new Date().toISOString();
      renderStamp();
      persist();
      if (stampResult) {
        stampResult.focus();
      }
    });
  }

  if (stampReset) {
    stampReset.addEventListener("click", function () {
      state.stampedAt = "";
      state.backup = "";
      state.ticks = { found: false, copied: false, opened: false };
      renderStamp();
      persist();
      if (backupButtons[0]) {
        backupButtons[0].focus();
      }
    });
  }

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (questionIndex + 1 >= QUESTIONS.length) {
        state.quiz = true;
        persist();
        showPassed();
        applyPointTicks();
        renderBar();
        return;
      }
      questionIndex += 1;
      renderQuestion();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.steps === "object" && data.steps) {
        state.steps = data.steps;
      }
      if (data && typeof data.ticks === "object" && data.ticks) {
        state.ticks.found = !!data.ticks.found;
        state.ticks.copied = !!data.ticks.copied;
        state.ticks.opened = !!data.ticks.opened;
      }
      if (data && typeof data.backup === "string") {
        state.backup = data.backup;
      }
      if (data && typeof data.stampedAt === "string") {
        state.stampedAt = data.stampedAt;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.steps = {};
    }
  }

  if (progressBox) {
    progressBox.addEventListener("change", renderBar);
    progressBox.addEventListener("cfso-progress-shown", function () {
      var quizBox = progressBox.querySelector('input[data-key="quiz"]');
      if (quizBox && quizBox.checked) {
        state.quiz = true;
        showPassed();
      }
      applyPointTicks();
      renderBar();
    });
  }

  load();
  if (progressBox) {
    var savedQuiz = progressBox.querySelector('input[data-key="quiz"]');
    if (savedQuiz && savedQuiz.checked) {
      state.quiz = true;
    }
  }
  renderSteps();
  renderStamp();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
