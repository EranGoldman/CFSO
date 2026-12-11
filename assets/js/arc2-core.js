/* Arc 2 lesson engine: the parts every redesigned lesson needs.
   Bar sync, step cards, the 3-question quick check, and the mascot line.
   A page calls CFSOArc2.initLesson({...}) once; per-lesson games stay in
   their own file so each one can look and feel different.

   Config
     rootId      id of the <article> that wraps the lesson
     steps       array of data-step values, in page order
     questions   array of {prompt, choices, answer, yes, hint}
     storeKey    localStorage key for this lesson
     noun        optional label for the step counter, default "steps"
     onPass      optional callback after the last question is answered
     carousel    optional true to render the quick check one question at a time
*/
(function () {
  "use strict";

  var DEFAULT_MASCOT = "/assets/img/mascot.svg";

  function mascotLine(text, src) {
    var line = document.createElement("div");
    line.className = "mascot-line";
    var img = document.createElement("img");
    img.src = src || DEFAULT_MASCOT;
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

  function initLesson(cfg) {
    var root = document.getElementById(cfg.rootId);
    if (!root || root.getAttribute("data-ready") === "yes") {
      return null;
    }
    root.setAttribute("data-ready", "yes");

    var steps = cfg.steps || [];
    var questions = cfg.questions || [];
    var storeKey = cfg.storeKey || "cfso.lesson.v1";
    var noun = cfg.noun || "steps";
    var mascotSrc = root.getAttribute("data-mascot") || DEFAULT_MASCOT;
    var state = { steps: {}, quiz: false };
    var questionIndex = 0;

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

    function persist() {
      try {
        window.localStorage.setItem(storeKey, JSON.stringify({
          steps: state.steps,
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

    /* Step cards ----------------------------------------------------------- */

    function renderSteps() {
      var done = 0;
      steps.forEach(function (id) {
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
        stepCount.textContent = done + " of " + steps.length + " " + noun + " done.";
      }
      if (stepsDoneNote) {
        stepsDoneNote.hidden = done !== steps.length;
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

    /* Quick check ---------------------------------------------------------- */

    function setFeedback(kind, text) {
      if (!quizFeedback) {
        return;
      }
      quizFeedback.className = "quiz-feedback is-" + kind;
      quizFeedback.textContent = "";
      quizFeedback.appendChild(mascotLine(text, mascotSrc));
    }

    function renderQuestion() {
      var item = questions[questionIndex];
      if (!item || !quizPrompt || !quizOptions) {
        return;
      }
      if (quizCount) {
        quizCount.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
      }
      quizPrompt.textContent = item.prompt;
      quizOptions.textContent = "";
      if (quizFeedback) {
        quizFeedback.textContent = "";
        quizFeedback.className = "quiz-feedback";
      }
      if (quizNext) {
        quizNext.hidden = true;
        quizNext.textContent = questionIndex + 1 === questions.length ? "Unlock the Cadet check" : "Next question";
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
      var item = questions[questionIndex];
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
        buttons[i].classList.remove("is-wrong");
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
        if (questionIndex + 1 >= questions.length) {
          state.quiz = true;
          persist();
          showPassed();
          tick("quiz");
          tick("done");
          renderBar();
          if (typeof cfg.onPass === "function") {
            cfg.onPass();
          }
          return;
        }
        questionIndex += 1;
        renderQuestion();
      });
    }

    /* Boot ----------------------------------------------------------------- */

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
      var saved = JSON.parse(window.localStorage.getItem(storeKey) || "{}");
      if (saved && typeof saved.steps === "object" && saved.steps) {
        state.steps = saved.steps;
      }
      state.quiz = !!(saved && saved.quiz);
    } catch (err) {
      state.steps = {};
    }

    if (progressBox) {
      var savedQuiz = progressBox.querySelector('input[data-key="quiz"]');
      if (savedQuiz && savedQuiz.checked) {
        state.quiz = true;
      }
    }

    renderSteps();
    if (state.quiz) {
      showPassed();
      tick("quiz");
      tick("done");
    } else {
      renderQuestion();
    }
    renderBar();

    return {
      mascot: function (text) {
        return mascotLine(text, mascotSrc);
      },
      state: state,
      renderBar: renderBar,
      renderSteps: renderSteps
    };
  }

  window.CFSOArc2 = { initLesson: initLesson, mascotLine: mascotLine };
})();
