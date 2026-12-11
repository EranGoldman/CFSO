(function () {
  var root = document.getElementById("cfso-city");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.city.v1";
  var STEPS = ["walk", "boxes", "map", "labels", "safety"];
  var STOPS = 4;
  var QUESTIONS = [
    {
      prompt: "Put the Internet City road trip in the right order, starting from your bedroom.",
      choices: [
        "Wi-Fi router → modem → ISP → the internet (a network of ISPs).",
        "Modem → Wi-Fi router → the internet → ISP.",
        "ISP → modem → Wi-Fi router → the internet.",
        "The internet → ISP → modem → Wi-Fi router."
      ],
      answer: 0,
      yes: "Yes! House first, then the on-ramp, then your city, then every city.",
      hint: "Try again. Start at the box in your house, and finish with the whole world."
    },
    {
      prompt: "What actually IS the internet?",
      choices: [
        "A giant connected network of thousands of ISPs, linked across countries and undersea cables.",
        "One single giant computer in a secret building.",
        "The Wi-Fi box in your hallway.",
        "A website made by one big company."
      ],
      answer: 0,
      yes: "Yes! A network of networks. There is no single magic computer that runs it.",
      hint: "Try again. The box in your hallway is the start of the trip, not the whole world."
    },
    {
      prompt: "Who is Layer 8, the floor above the 7 technical layers, and why does it matter?",
      choices: [
        "The Human Factor: you and your family. Technical locks still rely on safe human choices.",
        "A secret eighth cable hidden inside the modem.",
        "The company that manufactured your router.",
        "An extra app you install to make Wi-Fi faster."
      ],
      answer: 0,
      yes: "Yes! Every Arc 1 habit lives on floor 8. A strong tower still fails if a person opens the gate.",
      hint: "Try again. Floor 8 has no cable and no chip. It is the person holding the phone."
    }
  ];

  var state = { steps: {}, quiz: false, tour: 1, floor: 8 };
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
  var tour = document.getElementById("tour-app");
  var tourButtons = root.querySelectorAll(".tour-stop");
  var tourNext = document.getElementById("tour-next");
  var floorButtons = root.querySelectorAll(".floor-btn");
  var floorItems = root.querySelectorAll(".floor");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        tour: state.tour,
        floor: state.floor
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

  function renderBar() {
    var boxes = progressBox ? progressBox.querySelectorAll("input[type=checkbox]") : [];
    var n = 0;
    for (var i = 0; i < boxes.length; i += 1) {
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

  /* Tour ------------------------------------------------------------------ */

  function selectStop(n) {
    state.tour = n;
    if (tour) {
      tour.style.setProperty("--stop", String(n));
    }
    tourButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(Number(button.getAttribute("data-stop")) === n));
    });
    root.querySelectorAll(".tour-panel").forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute("data-panel")) !== n;
    });
  }

  tourButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectStop(Number(button.getAttribute("data-stop")));
      persist();
    });
  });

  if (tourNext) {
    tourNext.addEventListener("click", function () {
      var next = state.tour >= STOPS ? 1 : state.tour + 1;
      selectStop(next);
      persist();
      var target = root.querySelector('.tour-stop[data-stop="' + next + '"]');
      if (target) {
        target.focus({ preventScroll: true });
      }
    });
  }

  /* Tower ----------------------------------------------------------------- */

  function selectFloor(n) {
    state.floor = n;
    floorButtons.forEach(function (button) {
      button.setAttribute("aria-expanded", String(Number(button.getAttribute("data-floor")) === n));
    });
    floorItems.forEach(function (item) {
      item.classList.toggle("is-active", Number(item.getAttribute("data-floor")) === n);
    });
    root.querySelectorAll(".floor-panel").forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute("data-detail")) !== n;
    });
  }

  floorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectFloor(Number(button.getAttribute("data-floor")));
      persist();
    });
  });

  /* Steps ----------------------------------------------------------------- */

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

  /* Quick check ----------------------------------------------------------- */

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
    for (var i = 0; i < buttons.length; i += 1) {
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

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (questionIndex + 1 >= QUESTIONS.length) {
        state.quiz = true;
        persist();
        showPassed();
        tick("quiz");
        tick("done");
        renderBar();
        return;
      }
      questionIndex += 1;
      renderQuestion();
    });
  }

  /* Boot ------------------------------------------------------------------ */

  if (progressBox) {
    progressBox.addEventListener("change", renderBar);
    progressBox.addEventListener("cfso-progress-shown", function () {
      var quizBox = progressBox.querySelector('input[data-key="quiz"]');
      if (quizBox && quizBox.checked) {
        state.quiz = true;
        showPassed();
      }
      if (state.quiz) {
        tick("quiz");
        tick("done");
      }
      renderBar();
    });
  }

  try {
    var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
    if (data && typeof data.steps === "object" && data.steps) {
      state.steps = data.steps;
    }
    state.quiz = !!(data && data.quiz);
    state.tour = Number(data && data.tour) >= 1 && Number(data && data.tour) <= STOPS ? Number(data.tour) : 1;
    state.floor = Number(data && data.floor) >= 1 && Number(data && data.floor) <= 8 ? Number(data.floor) : 8;
  } catch (err) {
    state.steps = {};
  }

  if (progressBox) {
    var savedQuiz = progressBox.querySelector('input[data-key="quiz"]');
    if (savedQuiz && savedQuiz.checked) {
      state.quiz = true;
    }
  }

  renderSteps();
  selectStop(state.tour);
  selectFloor(state.floor);
  if (state.quiz) {
    showPassed();
    tick("quiz");
    tick("done");
  } else {
    renderQuestion();
  }
  renderBar();
})();
