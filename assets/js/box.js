(function () {
  var root = document.getElementById("cfso-box");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.box.v1";
  var STEPS = ["post", "sketch", "stamp", "inventory", "rule", "offline"];
  var TECH = ["network", "computers", "phones", "screens", "sneaky"];
  var QUESTIONS = [
    {
      prompt: "What is the guest rule you wrote on your map?",
      choices: [
        "Visitors ask a parent before joining Wi-Fi or plugging anything in, and nobody photographs the router sticker.",
        "Guests may use the Wi-Fi freely, as long as they are friendly.",
        "Guests should plug their own gadgets into any free socket."
      ],
      answer: 0,
      yes: "Yes! One rule, easy to remember: ask first, and keep the sticker private.",
      hint: "Try again. A rule with no asking in it is not a gate."
    },
    {
      prompt: "Which of these also has a tiny computer brain (CPU) and belongs on your Home Tech Map?",
      choices: [
        "A smart TV, a Wi-Fi printer, a smart speaker, and a robot vacuum.",
        "Only the family laptop and the phones.",
        "Only things with a screen you can touch."
      ],
      answer: 0,
      yes: "Yes! All of them. If it has a brain and joins the network, it goes on the map.",
      hint: "Try again. A printer and a vacuum have no screen, and they still think and connect."
    },
    {
      prompt: "Why do we keep the finished map and the updated inventory list on paper instead of posting them online?",
      choices: [
        "Because a map of your rooms and devices is private family information.",
        "Because paper is prettier than a photo.",
        "Because the map is too big to fit on a screen."
      ],
      answer: 0,
      yes: "Yes! A floor plan plus a gear list tells a stranger where to look. It stays at home.",
      hint: "Try again. It is not about looks. It is about who gets to see where everything lives."
    }
  ];

  var state = { steps: {}, quiz: false, tally: {} };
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
  var tallyLine = document.getElementById("tally-line");
  var tallyReset = document.getElementById("tally-reset");
  var printButton = document.getElementById("print-map");
  var tiles = root.querySelectorAll(".tech-tile");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        tally: state.tally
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

  function techLabel(slug) {
    var tile = root.querySelector('.tech-tile[data-tech="' + slug + '"]');
    var name = tile ? tile.querySelector(".tech-name") : null;
    return name ? name.textContent.replace(/\s+/g, " ").trim() : slug;
  }

  function totalMarked() {
    var total = 0;
    TECH.forEach(function (slug) {
      total += state.tally[slug] || 0;
    });
    return total;
  }

  function renderTally() {
    var total = totalMarked();
    if (tallyLine) {
      tallyLine.textContent = "Marked " + total + (total === 1 ? " smart device" : " smart devices") + " on my map!";
    }
    TECH.forEach(function (slug) {
      var tile = root.querySelector('.tech-tile[data-tech="' + slug + '"]');
      if (!tile) {
        return;
      }
      var count = state.tally[slug] || 0;
      var badge = tile.querySelector("[data-count]");
      var button = tile.querySelector(".tech-tap");
      tile.classList.toggle("is-marked", count > 0);
      if (badge) {
        badge.textContent = "×" + count;
        badge.hidden = count === 0;
      }
      if (button) {
        button.setAttribute("aria-pressed", count > 0 ? "true" : "false");
        button.setAttribute("aria-label", techLabel(slug) + ", marked " + count);
      }
    });
  }

  function onTile(button) {
    var tile = button.closest(".tech-tile");
    var slug = tile ? tile.getAttribute("data-tech") : null;
    if (!slug) {
      return;
    }
    state.tally[slug] = (state.tally[slug] || 0) + 1;
    renderTally();
    persist();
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

  root.querySelectorAll(".tech-tap").forEach(function (button) {
    button.addEventListener("click", function () {
      onTile(button);
    });
  });

  if (tallyReset) {
    tallyReset.addEventListener("click", function () {
      state.tally = {};
      renderTally();
      persist();
    });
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

  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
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
      state.quiz = !!(data && data.quiz);
      if (data && typeof data.tally === "object" && data.tally) {
        state.tally = data.tally;
      }
    } catch (err) {
      state.steps = {};
      state.tally = {};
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
  renderTally();
  renderSteps();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
