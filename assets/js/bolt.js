(function () {
  var root = document.getElementById("cfso-bolt");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.bolt.v1";
  var QUESTIONS = [
    {
      prompt: "Where do the recovery codes go?",
      choices: [
        "On paper with a parent, in the break-glass envelope. No photo.",
        "In a screenshot, so the camera roll keeps them.",
        "In a chat message to a friend."
      ],
      answer: 0,
      yes: "Yes! Paper with a parent. The camera roll is not the envelope.",
      hint: "Try again. A photo can back up to the cloud. Write the codes on paper."
    }
  ];

  var state = { app: "", locks: {}, quiz: false };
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
  var progressBox = document.getElementById("cfso-progress");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        app: state.app,
        locks: state.locks,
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

  function showTrack(which) {
    var a = document.getElementById("track-a");
    var b = document.getElementById("track-b");
    var tabA = document.getElementById("tab-a");
    var tabB = document.getElementById("tab-b");
    var useA = which !== "b";
    if (a) {
      a.hidden = !useA;
    }
    if (b) {
      b.hidden = useA;
    }
    if (tabA) {
      tabA.setAttribute("aria-selected", useA ? "true" : "false");
    }
    if (tabB) {
      tabB.setAttribute("aria-selected", useA ? "false" : "true");
    }
  }

  function paint() {
    root.querySelectorAll(".app-row").forEach(function (row) {
      var id = row.getAttribute("data-app");
      var on = state.app === id;
      row.classList.toggle("is-pick", on);
      var button = row.querySelector(".app-pick");
      if (button) {
        button.setAttribute("aria-pressed", on ? "true" : "false");
      }
    });
    root.querySelectorAll("[data-lock]").forEach(function (button) {
      var id = button.getAttribute("data-lock");
      var on = !!state.locks[id];
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.classList.toggle("is-on", on);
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
  }

  root.querySelectorAll(".app-pick").forEach(function (button) {
    button.addEventListener("click", function () {
      var row = button.closest(".app-row");
      state.app = row ? row.getAttribute("data-app") : "";
      paint();
      persist();
    });
  });

  root.querySelectorAll("[data-lock]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-lock");
      state.locks[id] = !state.locks[id];
      paint();
      persist();
    });
  });

  var tabA = document.getElementById("tab-a");
  var tabB = document.getElementById("tab-b");
  if (tabA) {
    tabA.addEventListener("click", function () {
      showTrack("a");
    });
  }
  if (tabB) {
    tabB.addEventListener("click", function () {
      showTrack("b");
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
      state.app = data && typeof data.app === "string" ? data.app : "";
      if (data && typeof data.locks === "object" && data.locks) {
        state.locks = data.locks;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.locks = {};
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
  paint();
  showTrack("a");
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
