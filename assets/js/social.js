(function () {
  var root = document.getElementById("cfso-social");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.social.v1";
  var MODES = ["account", "none"];
  var QUESTIONS = [
    {
      prompt: "What is the goal of your fence?",
      choices: [
        "To choose who gets to see your profile, your photos, and your location.",
        "To keep every person on the internet away forever.",
        "To make your account look popular."
      ],
      answer: 0,
      yes: "Yes! A fence picks who gets in. It does not have to wall off the whole street.",
      hint: "Try again. A fence chooses who can see you. It cannot make everyone vanish."
    },
    {
      prompt: "What can a photo's background give away?",
      choices: [
        "Clues like a school uniform, a street sign, or a house number.",
        "Nothing. Only your face matters.",
        "Only the size of the file."
      ],
      answer: 0,
      yes: "Yes! The background can point at your school or your street. Crop it or turn around.",
      hint: "Try again. Look past the face, at the edges of the picture."
    }
  ];

  var state = { mode: "account", fences: {}, rules: {}, steps: {}, quiz: false };
  var questionIndex = 0;
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var badgeLock = document.getElementById("badge-lock");
  var badgeWin = document.getElementById("badge-win");
  var progressBox = document.getElementById("cfso-progress");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        mode: state.mode,
        fences: state.fences,
        rules: state.rules,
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

  function showMode(name) {
    var i;
    state.mode = name;
    for (i = 0; i < MODES.length; i += 1) {
      var id = MODES[i];
      var panel = document.getElementById("panel-" + id);
      var tab = document.getElementById("tab-" + id);
      var on = id === name;
      if (panel) {
        panel.hidden = !on;
      }
      if (tab) {
        tab.setAttribute("aria-selected", on ? "true" : "false");
      }
    }
  }

  function paintChoices() {
    root.querySelectorAll(".fence-option").forEach(function (button) {
      var id = button.getAttribute("data-fence");
      button.setAttribute("aria-pressed", state.fences[id] ? "true" : "false");
    });
    root.querySelectorAll(".rule-row").forEach(function (button) {
      var id = button.getAttribute("data-rule");
      button.setAttribute("aria-pressed", state.rules[id] ? "true" : "false");
    });
    root.querySelectorAll(".step-card").forEach(function (card) {
      var id = card.getAttribute("data-step");
      var button = card.querySelector(".step-done");
      if (!id || !button) {
        return;
      }
      var on = !!state.steps[id];
      card.classList.toggle("is-done", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
      if (button.getAttribute("data-label") === null) {
        button.setAttribute("data-label", button.textContent);
      }
      button.textContent = on ? "Done" : button.getAttribute("data-label");
    });
    var paperButton = document.querySelector('[data-step="paper"]');
    if (paperButton) {
      paperButton.setAttribute("aria-pressed", state.steps.paper ? "true" : "false");
      if (paperButton.getAttribute("data-label") === null) {
        paperButton.setAttribute("data-label", paperButton.textContent);
      }
      paperButton.textContent = state.steps.paper ? "Done" : paperButton.getAttribute("data-label");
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
    if (!item || buttons[index].disabled) {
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

  MODES.forEach(function (id) {
    var tab = document.getElementById("tab-" + id);
    if (!tab) {
      return;
    }
    tab.addEventListener("click", function () {
      showMode(id);
      persist();
    });
  });

  var modeTabs = root.querySelectorAll(".mode-tab");
  modeTabs.forEach(function (tab, index) {
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
      }
      event.preventDefault();
      var step = event.key === "ArrowRight" ? 1 : modeTabs.length - 1;
      var next = modeTabs[(index + step) % modeTabs.length];
      next.click();
      next.focus();
    });
  });

  root.querySelectorAll(".fence-option").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-fence");
      if (!id) {
        return;
      }
      var on = !state.fences[id];
      state.fences = {};
      if (on) {
        state.fences[id] = true;
      }
      paintChoices();
      persist();
    });
  });

  root.querySelectorAll(".rule-row").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-rule");
      if (!id) {
        return;
      }
      state.rules[id] = !state.rules[id];
      if (!state.rules[id]) {
        delete state.rules[id];
      }
      paintChoices();
      persist();
    });
  });

  root.querySelectorAll(".step-done").forEach(function (button) {
    button.addEventListener("click", function () {
      var card = button.closest(".step-card");
      var id = card ? card.getAttribute("data-step") : button.getAttribute("data-step");
      if (!id) {
        return;
      }
      state.steps[id] = !state.steps[id];
      if (!state.steps[id]) {
        delete state.steps[id];
      }
      paintChoices();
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
      if (data && MODES.indexOf(data.mode) !== -1) {
        state.mode = data.mode;
      }
      if (data && typeof data.fences === "object" && data.fences) {
        state.fences = data.fences;
      }
      if (data && typeof data.rules === "object" && data.rules) {
        state.rules = data.rules;
      }
      if (data && typeof data.steps === "object" && data.steps) {
        state.steps = data.steps;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.fences = {};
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
  showMode(state.mode);
  paintChoices();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
