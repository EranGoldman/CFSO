(function () {
  var root = document.getElementById("cfso-passbolt");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.passbolt.v1";
  var CHOICES = [
    "A parent keeps it on paper, in the break-glass envelope.",
    "A group chat.",
    "This website."
  ];
  var state = { safety: false, checksum: false, quiz: false };
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var safetyButton = document.getElementById("safety-ok");
  var checksumButton = document.getElementById("checksum-ok");
  var quizApp = document.getElementById("quiz-app");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizPassed = document.getElementById("quiz-passed");
  var progressBox = document.getElementById("cfso-progress");

  function stepCount() {
    return (state.safety ? 1 : 0) + (state.checksum ? 1 : 0) + (state.quiz ? 1 : 0);
  }

  function renderBar() {
    var n = stepCount();
    var label;
    if (n === 3) {
      label = "All 3 steps are done. The lab sticker is unlocked.";
    } else if (!state.safety) {
      label = n + " of 3 done. Next: read the safety stop.";
    } else if (!state.checksum) {
      label = n + " of 3 done. Next: the fingerprint check.";
    } else {
      label = n + " of 3 done. Next: where the recovery kit goes.";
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
        safety: !!state.safety,
        checksum: !!state.checksum,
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

  function paintToggle(button, on, doneText, startText) {
    if (!button) {
      return;
    }
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.textContent = on ? doneText : startText;
    button.disabled = !!state.quiz && on;
  }

  function paint() {
    paintToggle(safetyButton, state.safety, "Parent is here!", "A parent is here");
    paintToggle(checksumButton, state.checksum, "OK is checked", "The check said OK");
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

  function showPassed() {
    if (quizApp) {
      quizApp.hidden = true;
    }
    if (quizPassed) {
      quizPassed.hidden = false;
    }
  }

  function renderQuiz() {
    if (!quizOptions) {
      return;
    }
    quizOptions.textContent = "";
    CHOICES.forEach(function (choice, index) {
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
    if (state.quiz || button.disabled) {
      return;
    }
    if (index !== 0) {
      button.classList.add("is-wrong");
      setFeedback("no", "Try again. The kit is paper for a parent. It does not go in a chat or on this website.");
      return;
    }
    quizOptions.querySelectorAll("button").forEach(function (item) {
      item.disabled = true;
    });
    button.classList.add("is-right");
    setFeedback("yes", "Yes! A parent keeps the kit. This page does not store it.");
    state.quiz = true;
    persist();
    showPassed();
    renderBar();
    tick("quiz");
    tick("done");
  }

  function copyText(button) {
    var block = button.parentNode.querySelector("code");
    var text = block ? block.textContent : "";
    function done(ok) {
      button.textContent = ok ? "Copied" : "Selected. Copy it.";
      window.setTimeout(function () {
        button.textContent = "Copy";
      }, 1600);
    }
    function selectAndCopy() {
      if (!block) {
        done(false);
        return;
      }
      var range = document.createRange();
      range.selectNodeContents(block);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      }, function () {
        selectAndCopy();
      });
      return;
    }
    selectAndCopy();
  }

  root.querySelectorAll(".copy").forEach(function (button) {
    button.addEventListener("click", function () {
      copyText(button);
    });
  });

  if (safetyButton) {
    safetyButton.addEventListener("click", function () {
      state.safety = !state.safety;
      paint();
      persist();
      renderBar();
    });
  }
  if (checksumButton) {
    checksumButton.addEventListener("click", function () {
      state.checksum = !state.checksum;
      paint();
      persist();
      renderBar();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      state.safety = !!data.safety;
      state.checksum = !!data.checksum;
      state.quiz = !!data.quiz;
    } catch (err) {
      state.safety = false;
    }
  }

  if (progressBox) {
    progressBox.addEventListener("cfso-progress-shown", function () {
      var quizBox = progressBox.querySelector('input[data-key="quiz"]');
      if (quizBox && quizBox.checked) {
        state.quiz = true;
      }
      if (state.quiz) {
        showPassed();
        tick("done");
      }
      renderBar();
    });
  }

  load();
  paint();
  if (state.quiz) {
    showPassed();
    tick("quiz");
    tick("done");
  } else {
    renderQuiz();
  }
  renderBar();
})();
