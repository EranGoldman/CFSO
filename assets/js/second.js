(function () {
  var root = document.getElementById("cfso-second");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.second.v1";
  var QUESTIONS = [
    {
      prompt: "Why is an authenticator app better than a text message?",
      choices: [
        "A text can be sent to another phone. The app's code stays on a phone a parent holds.",
        "A text message is always the stronger lock.",
        "The app emails your password to the site."
      ],
      answer: 0,
      yes: "Yes! The code stays on the phone. A text can be redirected.",
      hint: "Try again. A text message can leave the phone. The app's code stays put."
    }
  ];

  var state = { steps: {}, quiz: false };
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
      window.localStorage.setItem(STORE, JSON.stringify({ steps: state.steps, quiz: !!state.quiz }));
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
    if (!item || !quizPrompt || !quizOptions) {
      return;
    }
    if (quizCount) {
      quizCount.textContent = "Question 1 of 1";
    }
    quizPrompt.textContent = item.prompt;
    quizOptions.textContent = "";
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
    if (badgeLock) {
      badgeLock.hidden = true;
    }
    if (badgeWin) {
      badgeWin.hidden = false;
    }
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
