(function () {
  var root = document.getElementById("cfso-passwords");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.passwords.v1";
  var SHORT_SAMPLE = "K!d2026";
  var WORDS = [
    "purple", "taco", "rocket", "llama", "giant", "pickle", "moon", "banjo",
    "crispy", "dolphin", "velvet", "river", "cactus", "balloon", "quartz",
    "mango", "comet", "muffin", "wagon", "pebble", "lantern", "pancake",
    "violin", "marshmallow", "donut", "igloo", "noodle", "zebra", "kettle",
    "planet", "waffle", "sprout", "bubble", "magnet", "orange", "helmet",
    "cookie", "turtle", "pencil", "castle", "yogurt", "marble", "thunder",
    "cupcake", "hedgehog", "canyon", "sandal", "backpack", "jellyfish"
  ];
  var COLORS = ["#ff8ab4", "#ffe56a", "#7dffa8", "#d7f3ff", "#f0d6ff"];
  var QUESTIONS = [
    {
      prompt: "Which password is stronger and easier to remember?",
      choices: ["Tr0ub4#9", "crispy-dolphin-velvet-moon"],
      answer: 1,
      yes: "Yes! Four words you can picture beat a short jumble.",
      hint: "Try again. A few silly words are longer and easier to see in your head."
    },
    {
      prompt: "Your game site gets hacked. Why is reusing your email password dangerous?",
      choices: [
        "Thieves try that same password on your email and your other doors.",
        "The game keeps your high score.",
        "A long password is easier to guess."
      ],
      answer: 0,
      yes: "Yes! One stolen key can open the other doors.",
      hint: "Try again. Thieves try the stolen password on your other accounts."
    },
    {
      prompt: "Which password has a clue a stranger could guess?",
      choices: ["buddy2014", "river-cactus-balloon-quartz", "giant-pickle-moon-banjo"],
      answer: 0,
      yes: "Yes! A pet name and a year are clues. The silly ones are not.",
      hint: "Try again. Look for a pet name or a year someone could see online."
    }
  ];

  var state = { rules: {}, lab: false, quiz: false };
  var words = [];
  var questionIndex = 0;
  var compareOn = false;
  var mascotSrc = root.getAttribute("data-mascot") || "";

  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var ruleCount = document.getElementById("rule-count");
  var cards = root.querySelectorAll(".rule-card");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var rollButton = document.getElementById("roll-phrase");
  var compareButton = document.getElementById("compare-toggle");
  var compareBox = document.getElementById("compare-box");
  var phraseOut = document.getElementById("phrase");
  var sillyFill = document.getElementById("silly-fill");
  var sillyLabel = document.getElementById("silly-label");
  var shortFill = document.getElementById("short-fill");
  var shortLabel = document.getElementById("short-label");
  var badgeLock = document.getElementById("badge-lock");
  var badgeWin = document.getElementById("badge-win");
  var progressBox = document.getElementById("cfso-progress");

  function rulesDone() {
    return !!(state.rules.r1 && state.rules.r2 && state.rules.r3 && state.rules.r4);
  }

  function stepCount() {
    return (rulesDone() ? 1 : 0) + (state.lab ? 1 : 0) + (state.quiz ? 1 : 0);
  }

  function renderBar() {
    var n = stepCount();
    var label;
    if (n === 3) {
      label = "All 3 steps are done. Password Pro is unlocked.";
    } else if (!rulesDone()) {
      label = n + " of 3 done. Next: the four rules.";
    } else if (!state.lab) {
      label = n + " of 3 done. Next: roll a passphrase.";
    } else {
      label = n + " of 3 done. Next: the quick check.";
    }
    if (barFill) {
      barFill.style.width = (n / 3) * 100 + "%";
    }
    if (bar) {
      bar.setAttribute("aria-valuenow", String(n));
      bar.setAttribute("aria-valuetext", label);
    }
    if (barLabel) {
      barLabel.textContent = label;
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        rules: state.rules,
        lab: !!state.lab,
        quiz: !!state.quiz
      }));
    } catch (err) {
      /* The lab still works if this browser blocks storage. */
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

  function syncQuizFromBox() {
    if (!progressBox) {
      return;
    }
    var quizBox = progressBox.querySelector('input[data-key="quiz"]');
    if (quizBox && quizBox.checked) {
      state.quiz = true;
    }
  }

  function paintRule(card) {
    var on = !!state.rules[card.getAttribute("data-rule")];
    var button = card.querySelector(".rule-accept");
    card.classList.toggle("is-accepted", on);
    if (!button) {
      return;
    }
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.textContent = on ? "Got it!" : "Got it?";
    button.disabled = !!state.quiz;
  }

  function paintRules() {
    var accepted = 0;
    var i;
    for (i = 0; i < cards.length; i += 1) {
      paintRule(cards[i]);
      if (state.rules[cards[i].getAttribute("data-rule")]) {
        accepted += 1;
      }
    }
    if (ruleCount) {
      ruleCount.textContent = accepted + " of 4 rules got.";
    }
  }

  function meter(text) {
    var n = String(text || "").length;
    if (n < 8) {
      return { level: 0, label: "Instantly" };
    }
    if (n < 12) {
      return { level: 1, label: "Minutes" };
    }
    if (n < 16) {
      return { level: 2, label: "Years" };
    }
    return { level: 3, label: "Centuries!" };
  }

  function paintMeter(fill, label, text) {
    var info = meter(text);
    if (fill) {
      fill.className = "meter-fill is-" + info.level;
    }
    if (label) {
      label.textContent = info.label;
    }
  }

  function setCheck(id, on, name) {
    var item = document.getElementById(id);
    if (!item) {
      return;
    }
    item.classList.toggle("is-on", on);
    item.textContent = "";
    var icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = on ? "✅ " : "⬜ ";
    item.appendChild(icon);
    var status = document.createElement("span");
    status.className = "visually-hidden";
    status.textContent = on ? "Yes. " : "Not yet. ";
    item.appendChild(status);
    item.appendChild(document.createTextNode(name));
  }

  function phrase() {
    return words.length ? words.join("-") : "";
  }

  function paintLab() {
    var text = phrase();
    var slots = root.querySelectorAll(".dice-word");
    var i;
    for (i = 0; i < slots.length; i += 1) {
      slots[i].textContent = words[i] || "—";
    }
    root.querySelectorAll(".swap").forEach(function (button) {
      button.disabled = words.length === 0;
    });
    if (phraseOut) {
      phraseOut.textContent = text || "Roll the dice to make a practice passphrase.";
    }
    if (text) {
      paintMeter(sillyFill, sillyLabel, text);
      setCheck("check-long", text.length >= 16, "16 or more characters");
      setCheck("check-picture", words.length === 4, "Easy to picture");
      setCheck("check-personal", true, "No personal info");
    } else {
      if (sillyFill) {
        sillyFill.className = "meter-fill";
      }
      if (sillyLabel) {
        sillyLabel.textContent = "Roll first";
      }
      setCheck("check-long", false, "16 or more characters");
      setCheck("check-picture", false, "Easy to picture");
      setCheck("check-personal", false, "No personal info");
    }
    if (compareButton) {
      compareButton.disabled = !text;
    }
    paintMeter(shortFill, shortLabel, SHORT_SAMPLE);
  }

  function pick(except) {
    var pool = WORDS.filter(function (word) {
      return except.indexOf(word) === -1;
    });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function rollAll() {
    words = [];
    var i;
    for (i = 0; i < 4; i += 1) {
      words.push(pick(words));
    }
    state.lab = true;
    persist();
    paintLab();
    renderBar();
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
    if (!item || !quizOptions || !quizPrompt) {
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
      quizNext.textContent = questionIndex + 1 === QUESTIONS.length ? "Unlock Password Pro" : "Next question";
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

  function celebrate(host) {
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    var i;
    for (i = 0; i < 16; i += 1) {
      var bit = document.createElement("span");
      bit.className = "confetti-bit";
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = COLORS[i % COLORS.length];
      bit.style.animationDelay = (Math.random() * 0.15) + "s";
      host.appendChild(bit);
    }
    window.setTimeout(function () {
      host.querySelectorAll(".confetti-bit").forEach(function (bit) {
        bit.remove();
      });
    }, 1400);
  }

  function showPassed(withParty) {
    if (quizApp) {
      quizApp.hidden = true;
    }
    if (quizPassed) {
      quizPassed.hidden = false;
      if (withParty) {
        celebrate(quizPassed);
      }
    }
    if (badgeLock) {
      badgeLock.hidden = true;
    }
    if (badgeWin) {
      badgeWin.hidden = false;
    }
  }

  cards.forEach(function (card) {
    var button = card.querySelector(".rule-accept");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var id = card.getAttribute("data-rule");
      if (state.quiz && state.rules[id]) {
        return;
      }
      state.rules[id] = !state.rules[id];
      paintRules();
      persist();
      renderBar();
    });
  });

  if (rollButton) {
    rollButton.addEventListener("click", rollAll);
  }
  root.querySelectorAll(".swap").forEach(function (button) {
    button.addEventListener("click", function () {
      var index = Number(button.getAttribute("data-slot"));
      if (!words.length) {
        return;
      }
      words[index] = pick(words);
      state.lab = true;
      persist();
      paintLab();
      renderBar();
    });
  });
  if (compareButton && compareBox) {
    compareButton.addEventListener("click", function () {
      compareOn = !compareOn;
      compareBox.hidden = !compareOn;
      compareButton.setAttribute("aria-pressed", compareOn ? "true" : "false");
      compareButton.textContent = compareOn ? "Hide the short password" : "Compare with a short password";
    });
  }
  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (questionIndex + 1 >= QUESTIONS.length) {
        state.quiz = true;
        paintRules();
        persist();
        showPassed(true);
        renderBar();
        applyPointTicks();
        return;
      }
      questionIndex += 1;
      renderQuestion();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.rules === "object" && data.rules) {
        state.rules = data.rules;
      }
      state.lab = !!data.lab;
      state.quiz = !!data.quiz;
    } catch (err) {
      state.rules = {};
    }
  }

  if (progressBox) {
    progressBox.addEventListener("cfso-progress-shown", function () {
      var before = state.quiz;
      syncQuizFromBox();
      if (state.quiz && !before) {
        showPassed(false);
        paintRules();
      }
      applyPointTicks();
      renderBar();
    });
  }

  load();
  syncQuizFromBox();
  paintRules();
  paintLab();
  if (state.quiz) {
    showPassed(false);
  } else {
    renderQuestion();
  }
  renderBar();
  applyPointTicks();
})();
