(function () {
  var root = document.getElementById("cfso-lost");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.lost.v1";
  var STEPS = ["official", "audit", "paper", "envelope", "shame"];
  var SCENES = ["lost", "stolen", "gone"];
  var QUESTIONS = [
    {
      prompt: "In the garbage-bin Kindle story, how was a stranger able to buy books in the owner's name?",
      choices: [
        "The Kindle was still signed in to the family's Amazon account.",
        "The stranger guessed the family's Wi-Fi password.",
        "Kindles can buy books without any account at all."
      ],
      answer: 0,
      yes: "Yes! The gadget was dead. The account was wide open. Signing out is the lock, not the battery.",
      hint: "Try again. Nobody guessed a password. The family left an account open on a device they threw away."
    },
    {
      prompt: "What is the number one thing to do the moment a phone, tablet, or console goes missing?",
      choices: [
        "Tell a parent right away, so it can be locked and kicked off the accounts.",
        "Search online for a find-my-phone site and type the login.",
        "Wait until the end of the day in case it turns up."
      ],
      answer: 0,
      yes: "Yes! Speed is the whole trick. A parent can lock it while the battery still has power.",
      hint: "Try again. Waiting and random websites both help the thief, not you."
    },
    {
      prompt: "An old tablet will not turn on, and you are taking it to be recycled. What do you still do first?",
      choices: [
        "Log into the account on another computer and remove or deregister the device.",
        "Nothing. A dead tablet cannot reach the internet.",
        "Put it in the trash and buy a new one."
      ],
      answer: 0,
      yes: "Yes! Dead is not signed out. That is exactly the garbage-bin Kindle trap.",
      hint: "Try again. A dead gadget is still on the account list until someone removes it."
    }
  ];

  var state = { steps: {}, quiz: false, scene: "lost" };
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
  var printCard = document.getElementById("print-card");
  var sceneTabs = root.querySelectorAll(".zone-tab");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        scene: state.scene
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

  function selectScene(scene, focus) {
    if (SCENES.indexOf(scene) === -1) {
      scene = "lost";
    }
    state.scene = scene;
    for (var i = 0; i < sceneTabs.length; i += 1) {
      var tab = sceneTabs[i];
      var on = tab.getAttribute("data-scene") === scene;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && focus) {
        tab.focus();
      }
    }
    var panels = root.querySelectorAll(".zone-panel");
    for (var j = 0; j < panels.length; j += 1) {
      panels[j].hidden = panels[j].getAttribute("data-panel") !== scene;
    }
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

  for (var s = 0; s < sceneTabs.length; s += 1) {
    sceneTabs[s].addEventListener("click", function () {
      selectScene(this.getAttribute("data-scene") || "lost", false);
    });
    sceneTabs[s].addEventListener("keydown", function (event) {
      var key = event.key;
      var current = SCENES.indexOf(this.getAttribute("data-scene") || "lost");
      var next = -1;
      if (key === "ArrowRight" || key === "ArrowDown") {
        next = (current + 1) % SCENES.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        next = (current - 1 + SCENES.length) % SCENES.length;
      } else if (key === "Home") {
        next = 0;
      } else if (key === "End") {
        next = SCENES.length - 1;
      }
      if (next === -1) {
        return;
      }
      event.preventDefault();
      selectScene(SCENES[next], true);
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

  if (printCard) {
    printCard.addEventListener("click", function () {
      window.print();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.steps === "object" && data.steps) {
        state.steps = data.steps;
      }
      state.quiz = !!(data && data.quiz);
      if (data && SCENES.indexOf(data.scene) !== -1) {
        state.scene = data.scene;
      }
    } catch (err) {
      state.steps = {};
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
  selectScene(state.scene, false);
  renderSteps();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
