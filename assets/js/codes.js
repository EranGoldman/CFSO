(function () {
  var root = document.getElementById("cfso-codes");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.codes.v1";
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var state = { claimed: false, shift: 3 };

  var input = document.getElementById("toy-input");
  var slider = document.getElementById("toy-shift");
  var shiftOut = document.getElementById("toy-shift-out");
  var plainOut = document.getElementById("toy-plain");
  var keyOut = document.getElementById("toy-key");
  var cipherOut = document.getElementById("toy-cipher");
  var alphabetOut = document.getElementById("toy-alphabet");
  var roundtripOut = document.getElementById("toy-roundtrip");
  var claimButton = document.getElementById("toy-claim");
  var stickerLock = document.getElementById("sticker-lock");
  var stickerWin = document.getElementById("sticker-win");
  var progressBox = document.getElementById("cfso-progress");
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");

  function shiftLetter(letter, shift) {
    var index = ALPHABET.indexOf(letter);
    if (index === -1) {
      return letter;
    }
    var moved = ((index + shift) % 26 + 26) % 26;
    return ALPHABET.charAt(moved);
  }

  function shiftText(text, shift) {
    var out = "";
    for (var i = 0; i < text.length; i += 1) {
      out += shiftLetter(text.charAt(i), shift);
    }
    return out;
  }

  function clean(text) {
    return String(text || "")
      .toUpperCase()
      .replace(/[^A-Z ]+/g, "")
      .replace(/\s+/g, " ")
      .replace(/^ /, "");
  }

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify(state));
    } catch (err) {
      /* The page still works if this browser blocks storage. */
    }
  }

  function tick(key) {
    if (!progressBox) {
      return;
    }
    var box = progressBox.querySelector('input[data-key="' + key + '"]');
    if (!box || box.checked) {
      return;
    }
    box.checked = true;
    box.dispatchEvent(new Event("change", { bubbles: true }));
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

  function renderSticker() {
    if (stickerLock) {
      stickerLock.hidden = !!state.claimed;
    }
    if (stickerWin) {
      stickerWin.hidden = !state.claimed;
    }
    if (claimButton) {
      if (state.claimed) {
        claimButton.disabled = true;
      }
      claimButton.textContent = state.claimed ? "Secret code made" : "I made my secret code";
    }
  }

  function renderAlphabet(shift) {
    if (!alphabetOut) {
      return;
    }
    var parts = [];
    for (var i = 0; i < ALPHABET.length; i += 1) {
      parts.push(ALPHABET.charAt(i) + " → " + shiftLetter(ALPHABET.charAt(i), shift));
    }
    alphabetOut.textContent = "Your key rewrites the alphabet like this: " + parts.join(" · ");
  }

  function render() {
    var shift = Number(slider && slider.value);
    if (!shift || shift < 1 || shift > 25) {
      shift = 3;
    }
    state.shift = shift;
    var plain = clean(input ? input.value : "");
    var cipher = shiftText(plain, shift);

    if (shiftOut) {
      shiftOut.textContent = String(shift);
    }
    if (plainOut) {
      plainOut.textContent = plain || "—";
    }
    if (keyOut) {
      keyOut.textContent = String(shift);
    }
    if (cipherOut) {
      cipherOut.textContent = cipher || "—";
    }
    renderAlphabet(shift);

    if (roundtripOut) {
      if (!plain) {
        roundtripOut.textContent = "🔁 Type a word, then watch the same key run backwards.";
      } else {
        roundtripOut.textContent = "🔁 Same key, same lock, backwards: " + cipher + " becomes " + shiftText(cipher, -shift) + ". One key did both jobs.";
      }
    }

    if (claimButton) {
      var ready = plain.replace(/ /g, "").length >= 3;
      claimButton.disabled = !ready || !!state.claimed;
    }
  }

  if (input) {
    input.addEventListener("input", function () {
      var fixed = clean(input.value);
      if (fixed !== input.value) {
        var caret = input.selectionStart;
        input.value = fixed;
        try {
          input.setSelectionRange(caret, caret);
        } catch (err) {
          /* Some mobile keyboards do not expose a caret. */
        }
      }
      render();
    });
  }

  if (slider) {
    slider.addEventListener("input", function () {
      render();
      persist();
    });
  }

  root.querySelectorAll("[data-word]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!input) {
        return;
      }
      input.value = button.getAttribute("data-word") || "";
      render();
      input.focus();
    });
  });

  if (claimButton) {
    claimButton.addEventListener("click", function () {
      if (claimButton.disabled) {
        return;
      }
      state.claimed = true;
      persist();
      renderSticker();
      tick("quiz");
      tick("done");
      renderBar();
      if (stickerWin) {
        stickerWin.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    });
  }

  if (progressBox) {
    progressBox.addEventListener("change", renderBar);
    progressBox.addEventListener("cfso-progress-shown", function () {
      var quizBox = progressBox.querySelector('input[data-key="quiz"]');
      if (quizBox && quizBox.checked) {
        state.claimed = true;
        renderSticker();
      }
      renderBar();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.shift === "number") {
        state.shift = data.shift;
      }
      state.claimed = !!(data && data.claimed);
    } catch (err) {
      state.claimed = false;
    }
  }

  load();
  if (slider) {
    slider.value = String(state.shift);
  }
  if (progressBox) {
    var savedQuiz = progressBox.querySelector('input[data-key="quiz"]');
    if (savedQuiz && savedQuiz.checked) {
      state.claimed = true;
    }
  }
  render();
  renderSticker();
  renderBar();
})();
