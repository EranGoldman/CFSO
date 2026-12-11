(function () {
  var root = document.getElementById("cfso-locks");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.locks.v1";
  var STEPS = ["autolock", "combo", "vaultdoor", "share", "walk"];
  var ZONES = ["school", "home", "friends", "public"];
  var QUESTIONS = [
    {
      prompt: "When should you lock your screen?",
      choices: [
        "Every time you walk away, even for just a minute, at home, at school, or at a friend's house.",
        "Only at school, where other people can see your desk.",
        "Only when you are leaving the house for the whole day."
      ],
      answer: 0,
      yes: "Yes! Every time you walk away. A screen left open is a door left open.",
      hint: "Try again. A minute away is still a minute of open door."
    },
    {
      prompt: "Your best friend asks for your phone PIN at a sleepover to take photos. What is the smart move?",
      choices: [
        "Keep the PIN private and offer to unlock the camera yourself, or take the photo together.",
        "Give them the PIN, because best friends share everything.",
        "Write the PIN on a sticky note so they can use it any time."
      ],
      answer: 0,
      yes: "Yes! You can share the photo without sharing the key. Real friends respect a locked door.",
      hint: "Try again. You can share a photo without handing over the key to everything."
    },
    {
      prompt: "You find a cool USB stick on the floor near the school computers. What do you do?",
      choices: [
        "Never plug it in, and hand it to a teacher or a parent.",
        "Plug it in quickly to see whose it is, then give it back.",
        "Take it home and try it on the family computer later."
      ],
      answer: 0,
      yes: "Yes! A found USB stick is a found mystery. Hand it over and let an adult decide.",
      hint: "Try again. You cannot tell a friendly stick from a nasty one by looking."
    }
  ];

  var state = { steps: {}, quiz: false, zone: "school" };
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
  var zoneTabs = root.querySelectorAll(".zone-tab");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        steps: state.steps,
        quiz: !!state.quiz,
        zone: state.zone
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

  function selectZone(zone, focus) {
    if (ZONES.indexOf(zone) === -1) {
      zone = "school";
    }
    state.zone = zone;
    for (var i = 0; i < zoneTabs.length; i += 1) {
      var tab = zoneTabs[i];
      var on = tab.getAttribute("data-zone") === zone;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && focus) {
        tab.focus();
      }
    }
    var panels = root.querySelectorAll(".zone-panel");
    for (var j = 0; j < panels.length; j += 1) {
      panels[j].hidden = panels[j].getAttribute("data-panel") !== zone;
    }
    persist();
  }

  for (var z = 0; z < zoneTabs.length; z += 1) {
    zoneTabs[z].addEventListener("click", function () {
      selectZone(this.getAttribute("data-zone") || "school", false);
    });
    zoneTabs[z].addEventListener("keydown", function (event) {
      var key = event.key;
      var current = ZONES.indexOf(this.getAttribute("data-zone") || "school");
      var next = -1;
      if (key === "ArrowRight" || key === "ArrowDown") {
        next = (current + 1) % ZONES.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        next = (current - 1 + ZONES.length) % ZONES.length;
      } else if (key === "Home") {
        next = 0;
      } else if (key === "End") {
        next = ZONES.length - 1;
      }
      if (next === -1) {
        return;
      }
      event.preventDefault();
      selectZone(ZONES[next], true);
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

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.steps === "object" && data.steps) {
        state.steps = data.steps;
      }
      if (data && typeof data.zone === "string") {
        state.zone = data.zone;
      }
      state.quiz = !!(data && data.quiz);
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
  renderSteps();
  selectZone(state.zone, false);
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
