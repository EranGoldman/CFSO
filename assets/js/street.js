(function () {
  var root = document.getElementById("cfso-street");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.street.v1";
  var STEPS = ["notes", "devices", "colour", "draw", "safety"];
  var QUESTIONS = [
    {
      prompt: "What is a subnet in Internet City?",
      choices: [
        "A single device with a very fast cable.",
        "A local street of devices that can talk directly to each other without going out to the ISP highway.",
        "The name of the company that sells you internet.",
        "A password that unlocks the router.",
      ],
      answer: 1,
      yes: "Yes! A subnet is a street. Neighbours on it chat directly, and only outside mail visits the gate.",
      hint: "Try again. Think of a road with houses on it, where neighbours can talk over the fence."
    },
    {
      prompt: "In 192.168.1.25, with the mask 255.255.255.0, which part is what?",
      choices: [
        "192.168.1 is the house number, and .25 is the street name.",
        "192.168 is the street name, and 1.25 is the house number.",
        "192.168.1 is the street name, and .25 is the house number.",
        "You cannot tell without opening the router settings.",
      ],
      answer: 2,
      yes: "Yes! The three 255s lock the first three groups as the street, and the 0 leaves the last group as the house.",
      hint: "Try again. Count the 255s: three of them protect the first three groups."
    },
    {
      prompt: "Which layer of the 7+1 model uses IP addresses and subnets to group streets?",
      choices: [
        "Layer 1: the Physical Layer, where the cables are.",
        "Layer 2: the Data Link Layer, which delivers along the street.",
        "Layer 3: the Network Layer, where addresses and streets live.",
        "Layer 8: the Human Factor, where the people are.",
      ],
      answer: 2,
      yes: "Yes! Floor 3 draws the street. Floor 2 is the helpful postie who walks along it.",
      hint: "Try again. It is the floor with the map on it, the one that hands out house numbers."
    }
  ];

  var state = { steps: {}, quiz: false, cards: {} };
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
  var gameScore = document.getElementById("game-score");
  var gameFeedback = document.getElementById("game-feedback");
  var cards = root.querySelectorAll(".pair-card");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        cards: state.cards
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

  function mascotLine(text) {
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
    return line;
  }

  /* Same street or highway game -------------------------------------------- */

  function answeredCount() {
    var n = 0;
    cards.forEach(function (card) {
      if (state.cards[card.getAttribute("data-pair")]) {
        n += 1;
      }
    });
    return n;
  }

  function renderScore() {
    if (!gameScore) {
      return;
    }
    var n = answeredCount();
    gameScore.textContent = n + " of " + cards.length + " answered.";
    if (n === cards.length && gameFeedback && !gameFeedback.querySelector(".game-win")) {
      gameFeedback.textContent = "";
      var win = document.createElement("p");
      win.className = "game-win";
      win.textContent = "Four for four. You can read a street sign now: same first three numbers, same street.";
      gameFeedback.appendChild(win);
    }
  }

  function renderCard(card) {
    var id = card.getAttribute("data-pair");
    var done = !!state.cards[id];
    card.classList.toggle("is-solved", done);
    card.classList.remove("is-wrong");
    var reveal = card.querySelector(".pair-reveal");
    if (reveal) {
      reveal.hidden = !done;
    }
    card.querySelectorAll(".pair-choice").forEach(function (button) {
      if (done) {
        button.disabled = true;
        button.classList.toggle("is-right", button.getAttribute("data-pick") === card.getAttribute("data-answer"));
        button.classList.remove("is-wrong");
      } else {
        button.disabled = false;
        button.classList.remove("is-right", "is-wrong");
      }
    });
  }

  cards.forEach(function (card, cardIndex) {
    var id = "pair-" + (cardIndex + 1);
    card.setAttribute("data-pair", id);
    var pairName = "pair " + (cardIndex + 1);
    card.querySelectorAll(".pair-choice").forEach(function (button) {
      var isSame = button.getAttribute("data-pick") === "same";
      button.setAttribute("aria-label", (isSame ? "Same street" : "Different street") + " for " + pairName);
      button.addEventListener("click", function () {
        if (state.cards[id]) {
          return;
        }
        var pick = button.getAttribute("data-pick");
        if (pick !== card.getAttribute("data-answer")) {
          button.classList.add("is-wrong");
          button.disabled = true;
          card.classList.add("is-wrong");
          if (gameFeedback) {
            gameFeedback.textContent = "";
            gameFeedback.appendChild(mascotLine(card.getAttribute("data-hint") || "Not quite. Compare the first three numbers."));
          }
          return;
        }
        state.cards[id] = true;
        card.classList.remove("is-wrong");
        renderCard(card);
        if (gameFeedback) {
          gameFeedback.textContent = "";
          gameFeedback.appendChild(mascotLine(
            card.getAttribute("data-answer") === "same"
              ? "Yes! Both addresses start with " + card.getAttribute("data-streets") + ", so they chat right on the street."
              : "Yes! " + card.getAttribute("data-streets") + " are not one street, so the router gate passes the message along."
          ));
        }
        renderScore();
        persist();
      });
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
        var title = card.querySelector("h3");
        var num = card.querySelector(".step-num");
        button.setAttribute("aria-label", "Step " + (num ? num.textContent : "") + ": " + (title ? title.textContent.trim() : "step done"));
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
    quizFeedback.appendChild(mascotLine(text));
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
    if (data && typeof data.cards === "object" && data.cards) {
      state.cards = data.cards;
    }
    state.quiz = !!(data && data.quiz);
  } catch (err) {
    state.steps = {};
    state.cards = {};
  }

  if (progressBox) {
    var savedQuiz = progressBox.querySelector('input[data-key="quiz"]');
    if (savedQuiz && savedQuiz.checked) {
      state.quiz = true;
    }
  }

  cards.forEach(renderCard);
  renderScore();
  renderSteps();
  if (state.quiz) {
    showPassed();
    tick("quiz");
    tick("done");
  } else {
    renderQuestion();
  }
  renderBar();
})();
