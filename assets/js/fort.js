(function () {
  var root = document.getElementById("cfso-fort");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.fort.v1";
  var QUESTIONS = [
    {
      prompt: "Where should the family device map live?",
      choices: [
        "On paper, or in a parent's private file. Never on a public page.",
        "In a social post so cousins can help.",
        "In the name of the home Wi-Fi."
      ],
      answer: 0,
      yes: "Yes! The map stays at home. Serial numbers and network details stay off the internet.",
      hint: "Try again. A public page is the wrong pocket for this map."
    }
  ];

  var state = { found: {}, quiz: false };
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var foundCount = document.getElementById("found-count");
  var quizApp = document.getElementById("quiz-app");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var progressBox = document.getElementById("cfso-progress");
  var printButton = document.getElementById("print-map");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        found: state.found,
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

  function paintFound() {
    var n = 0;
    root.querySelectorAll(".find").forEach(function (button) {
      var id = button.getAttribute("data-find");
      var on = !!(id && state.found[id]);
      button.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) {
        n += 1;
      }
    });
    if (foundCount) {
      foundCount.textContent = "Found " + n + (n === 1 ? " device" : " devices") + " so far!";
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
    if (!quizPrompt || !quizOptions) {
      return;
    }
    quizPrompt.textContent = item.prompt;
    quizOptions.textContent = "";
    if (quizFeedback) {
      quizFeedback.textContent = "";
      quizFeedback.className = "quiz-feedback";
    }
    if (quizNext) {
      quizNext.hidden = true;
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
    var item = QUESTIONS[0];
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
  }

  function showPassed() {
    if (quizApp) {
      quizApp.hidden = true;
    }
    if (quizPassed) {
      quizPassed.hidden = false;
    }
  }

  root.querySelectorAll(".find").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-find");
      if (!id) {
        return;
      }
      state.found[id] = !state.found[id];
      if (!state.found[id]) {
        delete state.found[id];
      }
      paintFound();
      persist();
    });
  });

  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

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
      if (data && typeof data.found === "object" && data.found) {
        state.found = data.found;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.found = {};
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
  paintFound();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
