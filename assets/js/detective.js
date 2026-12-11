(function () {
  var root = document.getElementById("cfso-detective");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.detective.v1";
  var MODES = ["read", "ai"];
  var CLUES = ["names", "ads", "progress", "pay"];
  var QUESTION = {
    prompt: "An AI helper says our policy has a sneaky rule. What is the safest next step?",
    choices: [
      "Ask it to quote the exact sentence, then check that sentence in the real policy with a parent.",
      "Believe it, because the AI read the whole page.",
      "Post the policy and the AI's answer in a public chat."
    ],
    answer: 0,
    yes: "Yes! The quote is the proof. Check the sentence in the real policy with a parent.",
    hint: "Try again. An AI can make a mistake. Ask for the exact sentence, then check the page."
  };

  var state = { mode: "read", clues: {}, quiz: false };
  var answered = false;
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var progressBox = document.getElementById("cfso-progress");
  var clueCount = document.getElementById("clue-count");
  var clueWin = document.getElementById("clue-win");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var badgeLock = document.getElementById("badge-lock");
  var badgeWin = document.getElementById("badge-win");
  var promptEl = document.getElementById("detective-prompt");
  var copyButton = document.getElementById("copy-prompt");
  var copyStatus = document.getElementById("copy-status");
  var copyTimer = 0;

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        mode: state.mode,
        clues: state.clues,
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

  function showMode(name) {
    var i;
    state.mode = name;
    for (i = 0; i < MODES.length; i += 1) {
      var id = MODES[i];
      var panel = document.getElementById("panel-" + id);
      var tab = document.getElementById("tab-" + id);
      var on = id === name;
      if (panel) {
        panel.hidden = !on;
      }
      if (tab) {
        tab.setAttribute("aria-selected", on ? "true" : "false");
      }
    }
  }

  function renderClues() {
    var found = 0;
    root.querySelectorAll("input[data-clue]").forEach(function (box) {
      var id = box.getAttribute("data-clue");
      box.checked = !!state.clues[id];
      if (box.checked) {
        found += 1;
      }
    });
    if (clueCount) {
      clueCount.textContent = found + " of " + CLUES.length + " clues checked.";
    }
    if (clueWin) {
      clueWin.hidden = found !== CLUES.length;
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
    if (!quizPrompt || !quizOptions) {
      return;
    }
    if (quizCount) {
      quizCount.textContent = "One question";
    }
    quizPrompt.textContent = QUESTION.prompt;
    quizOptions.textContent = "";
    if (quizFeedback) {
      quizFeedback.textContent = "";
      quizFeedback.className = "quiz-feedback";
    }
    if (quizNext) {
      quizNext.hidden = true;
    }
    QUESTION.choices.forEach(function (choice, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = choice;
      button.addEventListener("click", function () {
        onChoice(index, button);
      });
      quizOptions.appendChild(button);
    });
  }

  function onChoice(index, button) {
    if (answered || button.disabled) {
      return;
    }
    if (index !== QUESTION.answer) {
      button.classList.add("is-wrong");
      setFeedback("no", QUESTION.hint);
      return;
    }
    answered = true;
    quizOptions.querySelectorAll("button").forEach(function (item) {
      item.disabled = true;
    });
    button.classList.add("is-right");
    setFeedback("yes", QUESTION.yes);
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

  function selectPrompt() {
    if (!promptEl) {
      return false;
    }
    try {
      var range = document.createRange();
      range.selectNodeContents(promptEl);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    } catch (err) {
      return false;
    }
  }

  function copyFallback() {
    var text = promptEl ? promptEl.textContent : "";
    if (!text) {
      return false;
    }
    var area = null;
    try {
      area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      if (document.execCommand("copy")) {
        return true;
      }
    } catch (err) {
      /* Fall through to the visible selection. */
    } finally {
      if (area && area.parentNode) {
        area.parentNode.removeChild(area);
      }
    }
    selectPrompt();
    return false;
  }

  function showCopyResult(ok) {
    if (copyStatus) {
      copyStatus.textContent = ok
        ? "Copied! Paste it into the AI chat after the policy text."
        : "Select the prompt text and press Ctrl+C (Cmd+C on a Mac).";
    }
    if (copyButton && ok) {
      if (!copyButton.getAttribute("data-label")) {
        copyButton.setAttribute("data-label", copyButton.textContent);
      }
      copyButton.textContent = "✅ Copied!";
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        copyButton.textContent = copyButton.getAttribute("data-label") || "📋 Copy prompt";
      }, 2200);
    }
  }

  function copyPrompt() {
    var text = promptEl ? promptEl.textContent : "";
    if (!text) {
      showCopyResult(false);
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showCopyResult(true);
      }, function () {
        showCopyResult(copyFallback());
      });
      return;
    }
    showCopyResult(copyFallback());
  }

  MODES.forEach(function (id) {
    var tab = document.getElementById("tab-" + id);
    if (!tab) {
      return;
    }
    tab.addEventListener("click", function () {
      showMode(id);
      persist();
    });
  });

  var modeTabs = root.querySelectorAll(".mode-tab");
  modeTabs.forEach(function (tab, index) {
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
      }
      event.preventDefault();
      var step = event.key === "ArrowRight" ? 1 : modeTabs.length - 1;
      var next = modeTabs[(index + step) % modeTabs.length];
      next.click();
      next.focus();
    });
  });

  root.querySelectorAll("input[data-clue]").forEach(function (box) {
    box.addEventListener("change", function () {
      var id = box.getAttribute("data-clue");
      if (!id) {
        return;
      }
      if (box.checked) {
        state.clues[id] = true;
      } else {
        delete state.clues[id];
      }
      renderClues();
      persist();
    });
  });

  if (copyButton) {
    copyButton.addEventListener("click", copyPrompt);
  }

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      state.quiz = true;
      persist();
      showPassed();
      applyPointTicks();
      renderBar();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && MODES.indexOf(data.mode) !== -1) {
        state.mode = data.mode;
      }
      if (data && typeof data.clues === "object" && data.clues) {
        state.clues = data.clues;
      }
      state.quiz = !!(data && data.quiz);
    } catch (err) {
      state.clues = {};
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
  showMode(state.mode);
  renderClues();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  applyPointTicks();
  renderBar();
})();
