(function () {
  var root = document.getElementById("cfso-backup");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.backup.v1";
  var STEPS = ["pick", "pack", "taste", "far", "map"];
  var QUESTIONS = [
    {
      prompt: "What does the 1 in the 3-2-1 backup rule mean?",
      choices: [
        "Keep one copy far away, like at a grandparent's house or another safe family place.",
        "Keep only one copy, so it is easy to find.",
        "Keep one copy inside the same backpack as the laptop."
      ],
      answer: 0,
      yes: "Yes! One copy lives somewhere else. If your home has a bad day, that copy still does.",
      hint: "Try again. The 1 is the copy that is far away from your home."
    },
    {
      prompt: "Why lock the drive, and why open a file from it first?",
      choices: [
        "Locking keeps snoops out if the drive is lost, and opening a file proves the copy really works.",
        "Locking makes the copy smaller, and opening a file makes it load faster.",
        "Locking is only for secrets, and opening a file is only for videos."
      ],
      answer: 0,
      yes: "Yes! A lock protects it, and the Taste Test proves it. An untested backup is just a rumor.",
      hint: "Try again. One action protects the copy, and the other proves the copy."
    }
  ];

  var state = { steps: {}, quiz: false };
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

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz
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
    var label = n + " of 4 checks. " + (n * 5) + " / 20 XP.";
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
      state.steps[id] = !state.steps[id];
      if (!state.steps[id]) {
        delete state.steps[id];
      }
      renderSteps();
      persist();
    });
  });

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
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
