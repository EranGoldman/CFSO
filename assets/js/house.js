(function () {
  var root = document.getElementById("cfso-house");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.house.v1";
  var STEPS = ["lookup", "pattern", "write", "safety"];
  var QUESTIONS = [
    {
      prompt: "Which layer of the Internet City tower handles IP addresses?",
      choices: [
        "Layer 1: the Physical Layer, where the cables and radio waves are.",
        "Layer 3: the Network Layer, where addresses and routes live.",
        "Layer 6: the Presentation Layer, where the locks and formats are.",
        "Layer 8: the Human Factor, where the people are."
      ],
      answer: 1,
      yes: "Yes! Floor 3 is the address floor. Every device gets a house number there.",
      hint: "Try again. It is the floor with the map on it, the one full of house numbers."
    },
    {
      prompt: "Which of these is a private IP, used only inside a home street?",
      choices: [
        "192.168.1.1",
        "203.0.113.10",
        "198.51.100.14",
        "192.0.2.10"
      ],
      answer: 0,
      yes: "Yes! 192.168.x.x is one of the three private ranges, and .1 is usually the router.",
      hint: "Try again. Look for 192.168., 10., or 172.16. to 172.31. The other three are practice addresses from the public side."
    },
    {
      prompt: "Why do you keep your family's public IP off game chats and screenshots?",
      choices: [
        "Because it is boring to read.",
        "Because the router needs the number all to itself.",
        "Because it is your home's outside address in Internet City, so strangers could learn your city or ISP and poke at your front gate.",
        "Because typing numbers is slower than typing names."
      ],
      answer: 2,
      yes: "Yes! A public address belongs to the whole house out in the city, so it stays home.",
      hint: "Try again. Think about the number on the outside of the building, not the flat number inside."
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
  var gameScore = document.getElementById("detective-score");
  var gameFeedback = document.getElementById("detective-feedback");
  var cards = root.querySelectorAll(".ip-card");
  var tabs = root.querySelectorAll(".os-tab");
  var panels = root.querySelectorAll(".os-panel");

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

  /* Device tabs ------------------------------------------------------------ */

  function selectOs(name) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-os") === name;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== "panel-" + name;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectOs(tab.getAttribute("data-os"));
    });
    tab.addEventListener("keydown", function (event) {
      var step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) {
        return;
      }
      event.preventDefault();
      var next = (index + step + tabs.length) % tabs.length;
      tabs[next].focus();
      selectOs(tabs[next].getAttribute("data-os"));
    });
  });

  /* IP detective game ------------------------------------------------------ */

  function solvedCount() {
    var n = 0;
    cards.forEach(function (card) {
      if (state.cards[card.getAttribute("data-ip")]) {
        n += 1;
      }
    });
    return n;
  }

  function renderScore() {
    if (!gameScore) {
      return;
    }
    var n = solvedCount();
    gameScore.textContent = n + " of " + cards.length + " solved.";
    if (n === cards.length && gameFeedback && !gameFeedback.querySelector(".detective-win")) {
      gameFeedback.textContent = "";
      var win = document.createElement("p");
      win.className = "detective-win";
      win.textContent = "Four for four, detective. You can spot a private street number now.";
      gameFeedback.appendChild(win);
    }
  }

  function renderCard(card) {
    var id = card.getAttribute("data-ip");
    var done = !!state.cards[id];
    card.classList.toggle("is-solved", done);
    card.classList.remove("is-wrong");
    var reveal = card.querySelector(".ip-reveal");
    if (reveal) {
      reveal.hidden = !done;
    }
    card.querySelectorAll(".ip-choice").forEach(function (button) {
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

  cards.forEach(function (card) {
    var ip = card.querySelector(".ip-value");
    card.setAttribute("data-ip", ip ? ip.textContent.trim() : "");
    card.querySelectorAll(".ip-choice").forEach(function (button) {
      button.setAttribute("aria-label", (button.textContent.indexOf("Private") !== -1 ? "Private" : "Public") + " for " + (ip ? ip.textContent.trim() : "this address"));
      button.addEventListener("click", function () {
        var id = card.getAttribute("data-ip");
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
            gameFeedback.appendChild(mascotLine(card.getAttribute("data-hint") || "Not quite. Look at the first two numbers."));
          }
          return;
        }
        state.cards[id] = true;
        card.classList.remove("is-wrong");
        renderCard(card);
        if (gameFeedback) {
          gameFeedback.textContent = "";
          gameFeedback.appendChild(mascotLine("Yes! " + (card.getAttribute("data-answer") === "private" ? "Private numbers only work inside a local street." : "Public numbers live out in Internet City, so they stay home.")));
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
        button.setAttribute("aria-label", "Step " + card.querySelector(".step-num").textContent + ": " + (title ? title.textContent.trim() : "step done"));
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

  selectOs("mac");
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
