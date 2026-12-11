(function () {
  var root = document.getElementById("cfso-mailbox");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.mailbox.v1";
  var SPOTS = ["from", "subject", "body", "link", "file"];
  var QUESTIONS = [
    {
      prompt: "What parts of an email can a stranger easily fake?",
      choices: [
        "The display name, the logo, and the urgent story. Check the real address, and leave links closed.",
        "Only the address after the @ sign. The display name is always true.",
        "Nothing. A famous name means the letter is real."
      ],
      answer: 0,
      yes: "Yes! The name and the rush can be copied. The address after the @ sign is the part to read, and the buttons stay closed.",
      hint: "Try again. A famous name is easy to copy."
    },
    {
      prompt: "Why is an authenticator app safer than getting a second-lock code in your email?",
      choices: [
        "If someone opens your mailbox, they would get password resets and the email codes in the same place.",
        "Email codes cannot be delayed.",
        "An authenticator app sends its code to the same mailbox."
      ],
      answer: 0,
      yes: "Yes! The mailbox would hold both keys. An authenticator app keeps the second code in a different pocket.",
      hint: "Try again. Think about what else already arrives in that mailbox."
    }
  ];

  var state = { spots: {}, real: false, quiz: false };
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
  var spotCount = document.getElementById("spot-count");
  var spotDone = document.getElementById("spot-done");
  var realButton = document.getElementById("real-done");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        spots: state.spots,
        real: !!state.real,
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

  function foundCount() {
    var n = 0;
    var i;
    for (i = 0; i < SPOTS.length; i += 1) {
      if (state.spots[SPOTS[i]]) {
        n += 1;
      }
    }
    return n;
  }

  function paintSpots() {
    var i;
    for (i = 0; i < SPOTS.length; i += 1) {
      var id = SPOTS[i];
      var button = root.querySelector('.hotspot[data-spot="' + id + '"]');
      var clue = document.getElementById("clue-" + id);
      var on = !!state.spots[id];
      if (button) {
        button.classList.toggle("is-found", on);
        button.setAttribute("aria-expanded", on ? "true" : "false");
      }
      if (clue) {
        clue.hidden = !on;
      }
    }
    var n = foundCount();
    if (spotCount) {
      spotCount.textContent = n + " of 5 clues.";
    }
    if (spotDone) {
      spotDone.hidden = n !== SPOTS.length;
    }
    if (realButton) {
      realButton.setAttribute("aria-pressed", state.real ? "true" : "false");
      if (realButton.getAttribute("data-label") === null) {
        realButton.setAttribute("data-label", realButton.textContent);
      }
      realButton.textContent = state.real ? "Done" : realButton.getAttribute("data-label");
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

  root.querySelectorAll(".hotspot").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-spot");
      if (!id) {
        return;
      }
      state.spots[id] = true;
      paintSpots();
      persist();
    });
  });

  if (realButton) {
    realButton.addEventListener("click", function () {
      state.real = !state.real;
      paintSpots();
      persist();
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
      if (data && typeof data.spots === "object" && data.spots) {
        state.spots = data.spots;
      }
      state.real = !!(data && data.real);
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.spots = {};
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
  paintSpots();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
