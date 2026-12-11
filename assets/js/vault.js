(function () {
  var root = document.getElementById("cfso-vault");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.vault.v1";
  var QUESTIONS = [
    {
      prompt: "Who must know the master password?",
      choices: [
        "Only the kid.",
        "A parent. The kid may watch. A parent still knows it.",
        "Nobody. The vault remembers it alone."
      ],
      answer: 1,
      yes: "Yes! A parent holds the key to the key ring.",
      hint: "Try again. A parent has to know the master password."
    },
    {
      prompt: "Why should the only copy of the family vault not live on a laptop with no backup?",
      choices: [
        "The laptop can sleep, break, or get lost, and the logins go with it.",
        "A laptop is always faster.",
        "Stickers need a laptop."
      ],
      answer: 0,
      yes: "Yes! A paper copy of the way back in belongs in the break-glass envelope.",
      hint: "Try again. If that laptop is the only copy, a broken computer can lock the family out."
    }
  ];
  var NOTES = {
    free: "Bitwarden is the fit. Start on the free plan. A parent confirms the price before any upgrade.",
    easy: "1Password is the fit when a parent wants the Emergency Kit and family recovery. There is no free plan. A parent confirms the price and types any card.",
    lab: "Passbolt is the fit for a practice lab on a computer you already own. It is not the day-1 family vault."
  };

  var state = { rules: {}, quiz: false };
  var questionIndex = 0;
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var cards = root.querySelectorAll("[data-rule]");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var badgeLock = document.getElementById("badge-lock");
  var badgeWin = document.getElementById("badge-win");
  var pickNote = document.getElementById("pick-note");
  var progressBox = document.getElementById("cfso-progress");

  function rulesDone() {
    return !!(state.rules.own && state.rules.choices);
  }

  function stepCount() {
    return (state.rules.own ? 1 : 0) + (state.rules.choices ? 1 : 0) + (state.quiz ? 1 : 0);
  }

  function renderBar() {
    var n = stepCount();
    var label;
    if (n === 3) {
      label = "All 3 steps are done. The Cadet check is unlocked.";
    } else if (!state.rules.own) {
      label = n + " of 3 done. Next: the family rule.";
    } else if (!state.rules.choices) {
      label = n + " of 3 done. Next: the three choices.";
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

  function syncQuizFromBox() {
    var quizBox = progressBox && progressBox.querySelector('input[data-key="quiz"]');
    if (quizBox && quizBox.checked) {
      state.quiz = true;
    }
  }

  function paintRules() {
    var i;
    for (i = 0; i < cards.length; i += 1) {
      var id = cards[i].getAttribute("data-rule");
      var on = !!state.rules[id];
      var button = cards[i].querySelector ? cards[i].querySelector(".rule-accept") : null;
      if (cards[i].classList) {
        cards[i].classList.toggle("is-accepted", on);
      }
      if (!button) {
        button = cards[i];
      }
      if (button && button.classList.contains("rule-accept")) {
        button.setAttribute("aria-pressed", on ? "true" : "false");
        button.textContent = on ? "Got it!" : (id === "choices" ? "I can see the three choices" : "Got it?");
        button.disabled = !!state.quiz;
      }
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

  cards.forEach(function (card) {
    var button = card.classList.contains("rule-accept") ? card : card.querySelector(".rule-accept");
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

  root.querySelectorAll(".pick").forEach(function (button) {
    button.addEventListener("click", function () {
      var pick = button.getAttribute("data-pick");
      root.querySelectorAll(".vault-option").forEach(function (option) {
        option.classList.toggle("is-pick", option.getAttribute("data-option") === pick);
      });
      root.querySelectorAll(".pick").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      if (pickNote) {
        pickNote.textContent = NOTES[pick] || "";
      }
    });
  });

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (questionIndex + 1 >= QUESTIONS.length) {
        state.quiz = true;
        paintRules();
        persist();
        showPassed();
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
        showPassed();
        paintRules();
      }
      applyPointTicks();
      renderBar();
    });
  }

  load();
  syncQuizFromBox();
  paintRules();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  renderBar();
  applyPointTicks();
})();
