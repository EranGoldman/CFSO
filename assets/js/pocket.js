(function () {
  var root = document.getElementById("cfso-pocket");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.pocket.v1";
  var QUESTIONS = [
    {
      prompt: "What belongs on the kid's phone?",
      choices: [
        "Only the kid's own keys, behind the phone lock and the vault lock.",
        "The parent's bank logins, so they are handy.",
        "The parent's main email password, typed into a note."
      ],
      answer: 0,
      yes: "Yes! Carry only your own keys. Two locks stay on.",
      hint: "Try again. A parent's bank and main email stay off this phone."
    }
  ];

  var state = { safety: false, steps: {}, quiz: false };
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var safetyButton = document.getElementById("safety-ok");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var progressBox = document.getElementById("cfso-progress");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        safety: !!state.safety,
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

  function paintSteps() {
    root.querySelectorAll(".step-card").forEach(function (card) {
      var id = card.getAttribute("data-step");
      var button = card.querySelector(".step-done");
      var on = !!state.steps[id];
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
    if (safetyButton) {
      safetyButton.setAttribute("aria-pressed", state.safety ? "true" : "false");
      safetyButton.textContent = state.safety ? "Kid keys only. Got it!" : "The phone will see kid keys only";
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
    var item = QUESTIONS[0];
    if (!item || !quizOptions || !quizPrompt) {
      return;
    }
    if (quizCount) {
      quizCount.textContent = "Question 1 of 1";
    }
    quizPrompt.textContent = item.prompt;
    quizOptions.textContent = "";
    if (quizNext) {
      quizNext.hidden = true;
    }
    item.choices.forEach(function (choice, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = choice;
      button.addEventListener("click", function () {
        var buttons = quizOptions.querySelectorAll("button");
        if (buttons[index].disabled) {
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
      });
      quizOptions.appendChild(button);
    });
  }

  function showPassed() {
    if (quizApp) {
      quizApp.hidden = true;
    }
    if (quizPassed) {
      quizPassed.hidden = false;
    }
  }

  if (safetyButton) {
    safetyButton.addEventListener("click", function () {
      state.safety = !state.safety;
      paintSteps();
      persist();
    });
  }

  root.querySelectorAll(".step-card").forEach(function (card) {
    var button = card.querySelector(".step-done");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var id = card.getAttribute("data-step");
      state.steps[id] = !state.steps[id];
      paintSteps();
      persist();
    });
  });

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      state.quiz = true;
      persist();
      showPassed();
      applyPointTicks();
      renderBar();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      state.safety = !!(data && data.safety);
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
  paintSteps();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
