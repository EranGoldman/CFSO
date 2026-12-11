(function () {
  var root = document.getElementById("cfso-phish");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.phish.v1";
  var QUESTIONS = [
    {
      prompt: "What is the number-one trick phishing messages use to stop you from thinking clearly?",
      choices: [
        "They rush you with fear, excitement, or a fake emergency.",
        "They always use bad spelling, so neat words mean the letter is real.",
        "They can only arrive as email."
      ],
      answer: 0,
      yes: "Yes! A rush is the trap. Count to 10, then check outside the message.",
      hint: "Try again. The rush is the point, and neat spelling can still be fake."
    },
    {
      prompt: "What should you do if a scary message threatens you and demands that you reply or send something?",
      choices: [
        "Do not cooperate, do not reply, and tell a trusted adult immediately.",
        "Reply once so the threat stops.",
        "Send what they ask, then tell nobody."
      ],
      answer: 0,
      yes: "Yes! Freeze, do not reply, and show a trusted adult. Asking for help is the strong move.",
      hint: "Try again. A reply teaches them to push harder. An adult is the next step."
    }
  ];

  var state = { cards: {}, quiz: false };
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
  var spotFeedback = document.getElementById("phish-feedback");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        cards: state.cards,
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

  function cardNodes() {
    return root.querySelectorAll(".phish-card");
  }

  function labeledCount() {
    var n = 0;
    cardNodes().forEach(function (card) {
      var id = card.getAttribute("data-card");
      if (id && state.cards[id]) {
        n += 1;
      }
    });
    return n;
  }

  function showMascot(box, text) {
    if (!box) {
      return;
    }
    box.className = "quiz-feedback is-yes";
    box.textContent = "";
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
    box.appendChild(line);
  }

  function paintCards() {
    var total = 0;
    cardNodes().forEach(function (card) {
      total += 1;
      var id = card.getAttribute("data-card");
      var pick = state.cards[id];
      var answer = card.getAttribute("data-answer");
      var buttons = card.querySelectorAll(".pick");
      var i;
      for (i = 0; i < buttons.length; i += 1) {
        var choice = buttons[i].getAttribute("data-pick");
        buttons[i].disabled = !!pick;
        buttons[i].classList.toggle("is-right", !!pick && choice === answer);
        buttons[i].classList.toggle("is-wrong", !!pick && choice === pick && pick !== answer);
      }
      card.classList.toggle("is-done", !!pick);
    });
    var n = labeledCount();
    if (spotCount) {
      spotCount.textContent = n + " of " + total + " labeled.";
    }
    if (spotDone) {
      spotDone.hidden = n !== total || total === 0;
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

  cardNodes().forEach(function (card) {
    card.querySelectorAll(".pick").forEach(function (button) {
      button.addEventListener("click", function () {
        var id = card.getAttribute("data-card");
        if (!id || state.cards[id]) {
          return;
        }
        var pick = button.getAttribute("data-pick");
        var answer = card.getAttribute("data-answer");
        state.cards[id] = pick;
        var node = card.querySelector(pick === answer ? ".why-right" : ".why-wrong");
        showMascot(spotFeedback, node ? node.textContent : "");
        paintCards();
        persist();
      });
    });
  });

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
      if (data && typeof data.cards === "object" && data.cards) {
        state.cards = data.cards;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.cards = {};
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
  paintCards();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
