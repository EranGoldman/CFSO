(function () {
  var root = document.getElementById("cfso-breaker");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.codebreaker.v1";
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var BOSS_CIPHER = "ZIT EQZ SGEAL ZIT UQZT";
  var BOSS_PLAIN = "THE CAT LOCKS THE GATE";
  var CAESAR = [
    { plain: "LOCK THE DISK", shift: 3 },
    { plain: "SHIELD YOUR PIN", shift: 9 },
    { plain: "TRUST NO MYSTERY USB", shift: 14 },
    { plain: "KEEP THE VAULT SHUT", shift: 20 }
  ];
  var ENGLISH = [
    ["E", 12.7],
    ["T", 9.1],
    ["A", 8.2],
    ["O", 7.5],
    ["I", 7.0],
    ["N", 6.7],
    ["S", 6.3],
    ["H", 6.1]
  ];

  var state = { solved: {}, boss: {}, caesar: 0 };
  var bossSolved = false;
  var caesarWon = false;

  var progressBox = document.getElementById("cfso-progress");
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var solvedCount = document.getElementById("solved-count");
  var confettiBox = document.getElementById("confetti");
  var stickerLock = document.getElementById("sticker-lock");
  var stickerWin = document.getElementById("sticker-win");

  var answer1 = document.getElementById("answer-1");
  var answer3 = document.getElementById("answer-3");
  var line1 = document.getElementById("answer-line-1");
  var line3 = document.getElementById("answer-line-3");
  var line4 = document.getElementById("answer-line-4");
  var tries = { 1: 0, 3: 0, 4: 0 };

  var caesarSlider = document.getElementById("caesar-slider");
  var caesarShiftOut = document.getElementById("caesar-shift-out");
  var caesarCipher = document.getElementById("caesar-cipher");
  var caesarAlphabet = document.getElementById("caesar-alphabet");
  var caesarPreview = document.getElementById("caesar-preview");
  var caesarStatus = document.getElementById("caesar-status");
  var caesarNew = document.getElementById("caesar-new");

  var mirrorTop = document.getElementById("mirror-top");
  var mirrorBottom = document.getElementById("mirror-bottom");
  var mirrorReadout = document.getElementById("mirror-readout");

  var bossDecode = document.getElementById("boss-decode");
  var letterGrid = document.getElementById("letter-grid");
  var bossCheck = document.getElementById("boss-check");
  var bossFrequency = document.getElementById("boss-frequency");
  var freqPanel = document.getElementById("freq-panel");
  var freqEnglish = document.getElementById("freq-english");
  var freqPuzzle = document.getElementById("freq-puzzle");
  var resetButton = document.getElementById("breaker-reset");

  function normalize(text) {
    return String(text || "").toUpperCase().replace(/[^A-Z]/g, "");
  }

  function shiftLetter(letter, steps) {
    var index = ALPHABET.indexOf(letter);
    if (index === -1) {
      return letter;
    }
    return ALPHABET.charAt(((index + steps) % 26 + 26) % 26);
  }

  function shiftText(text, steps) {
    var out = "";
    for (var i = 0; i < text.length; i += 1) {
      out += shiftLetter(text.charAt(i), steps);
    }
    return out;
  }

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify(state));
    } catch (err) {
      /* The lab still runs if this browser blocks storage. */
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

  function countSolved() {
    var n = 0;
    ["1", "2", "3", "4"].forEach(function (level) {
      if (state.solved[level]) {
        n += 1;
      }
    });
    return n;
  }

  function celebrate() {
    if (!confettiBox) {
      return;
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    var colors = ["#ffe066", "#7dffa8", "#ff8ab4", "#9ecbff", "#c9c2ff"];
    for (var i = 0; i < 42; i += 1) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = Math.random() * 0.4 + "s";
      piece.style.animationDuration = 1.8 + Math.random() * 1.2 + "s";
      confettiBox.appendChild(piece);
      window.setTimeout(function (el) {
        return function () {
          if (el.parentNode) {
            el.parentNode.removeChild(el);
          }
        };
      }(piece), 3400);
    }
  }

  function setLine(el, kind, text) {
    if (!el) {
      return;
    }
    el.textContent = text;
    el.classList.toggle("is-yes", kind === "yes");
    el.classList.toggle("is-no", kind === "no");
  }

  function renderTracker() {
    var n = countSolved();
    var label = "Solved " + n + " / 4 ciphers.";
    if (solvedCount) {
      solvedCount.textContent = label;
    }
    if (barFill) {
      barFill.style.width = (n / 4) * 100 + "%";
    }
    if (bar) {
      bar.setAttribute("aria-valuenow", String(n));
      bar.setAttribute("aria-valuetext", label);
    }
    if (stickerLock) {
      stickerLock.hidden = n === 4;
    }
    if (stickerWin) {
      stickerWin.hidden = n !== 4;
    }
  }

  function renderLevels() {
    ["1", "2", "3", "4"].forEach(function (level) {
      var chip = document.getElementById("level-status-" + level);
      var card = document.getElementById("level-" + level);
      var solved = !!state.solved[level];
      if (chip) {
        chip.textContent = solved ? "✅ Cracked" : "Unsolved";
        chip.classList.toggle("is-solved", solved);
      }
      if (card) {
        card.classList.toggle("is-solved", solved);
      }
      var result = document.getElementById("result-" + level);
      if (result && solved) {
        result.hidden = false;
      }
    });
  }

  function markSolved(level) {
    var first = !state.solved[level];
    state.solved[level] = true;
    persist();
    var result = document.getElementById("result-" + level);
    if (result) {
      result.hidden = false;
    }
    renderLevels();
    if (first) {
      celebrate();
    }
    renderTracker();
    if (countSolved() === 4) {
      tick("quiz");
      tick("done");
    }
  }

  function showHint(level) {
    var hint = document.getElementById("hint-" + level);
    var button = root.querySelector('[data-hint="' + level + '"]');
    if (hint) {
      hint.hidden = false;
    }
    if (button) {
      button.setAttribute("aria-expanded", "true");
    }
  }

  function wireHintButtons() {
    root.querySelectorAll("[data-hint]").forEach(function (button) {
      button.addEventListener("click", function () {
        var level = button.getAttribute("data-hint");
        var hint = document.getElementById("hint-" + level);
        var open = hint && !hint.hidden;
        if (hint) {
          hint.hidden = open;
        }
        button.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });
  }

  /* Level 1 */

  function checkReverse() {
    if (normalize(answer1 && answer1.value) === normalize("STAY SAFE CADET")) {
      setLine(line1, "yes", "✅ That is it. STAY SAFE CADET.");
      markSolved("1");
      return;
    }
    tries[1] += 1;
    setLine(line1, "no", "Not yet. Read each word from its last letter to its first.");
    if (tries[1] >= 2) {
      showHint("1");
    }
  }

  /* Level 2 */

  function currentCaesar() {
    return CAESAR[state.caesar] || CAESAR[0];
  }

  function renderCaesar() {
    var challenge = currentCaesar();
    var cipher = shiftText(challenge.plain, challenge.shift);
    if (caesarCipher) {
      caesarCipher.textContent = cipher;
    }
    var guess = caesarSlider ? Number(caesarSlider.value) : 0;
    if (caesarShiftOut) {
      caesarShiftOut.textContent = String(guess);
    }
    if (caesarAlphabet) {
      var parts = [];
      for (var i = 0; i < ALPHABET.length; i += 1) {
        parts.push(ALPHABET.charAt(i) + "→" + shiftLetter(ALPHABET.charAt(i), guess));
      }
      caesarAlphabet.textContent = "Key " + guess + " rewrites the alphabet: " + parts.join(" ");
    }
    var decoded = shiftText(cipher, -guess);
    if (caesarPreview) {
      caesarPreview.textContent = decoded;
    }
    var hit = normalize(decoded) === normalize(challenge.plain);
    if (hit && !caesarWon) {
      caesarWon = true;
      if (caesarStatus) {
        caesarStatus.textContent = "🎉 That reads: " + challenge.plain + ". You found the key: " + challenge.shift + ".";
      }
      var stamp = document.getElementById("solved-stamp-2");
      if (stamp) {
        stamp.textContent = "✅ Cracked: " + challenge.plain;
      }
      markSolved("2");
      return;
    }
    if (caesarStatus) {
      if (hit) {
        caesarStatus.textContent = "🎉 That reads: " + challenge.plain + ". You found the key: " + challenge.shift + ".";
      } else if (guess === 0) {
        caesarStatus.textContent = "Keep sliding until the letters turn into words.";
      } else {
        caesarStatus.textContent = "Still soup. Keep sliding and read it out loud.";
      }
    }
  }

  /* Level 3 */

  function buildMirror() {
    var top = "ABCDEFGHIJKLM";
    var bottom = "ZYXWVUTSRQPON";
    var i;
    var button;
    for (i = 0; i < top.length; i += 1) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "mirror-letter";
      button.textContent = top.charAt(i);
      button.setAttribute("data-pair", String(i));
      button.setAttribute("data-letter", top.charAt(i));
      button.setAttribute("aria-label", top.charAt(i) + ", mirror of " + bottom.charAt(i));
      mirrorTop.appendChild(button);
    }
    for (i = 0; i < bottom.length; i += 1) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "mirror-letter";
      button.textContent = bottom.charAt(i);
      button.setAttribute("data-pair", String(i));
      button.setAttribute("data-letter", bottom.charAt(i));
      button.setAttribute("aria-label", bottom.charAt(i) + ", mirror of " + top.charAt(i));
      mirrorBottom.appendChild(button);
    }
    root.querySelectorAll(".mirror-letter").forEach(function (letterButton) {
      letterButton.addEventListener("click", function () {
        var pair = letterButton.getAttribute("data-pair");
        root.querySelectorAll(".mirror-letter").forEach(function (other) {
          other.classList.toggle("is-lit", other.getAttribute("data-pair") === pair);
        });
        var letter = letterButton.getAttribute("data-letter");
        var partner = letter === top.charAt(Number(pair)) ? bottom.charAt(Number(pair)) : top.charAt(Number(pair));
        if (mirrorReadout) {
          mirrorReadout.textContent = letter + " ↔ " + partner + ". In this cipher, " + letter + " becomes " + partner + ".";
        }
      });
    });
  }

  function checkMirror() {
    if (normalize(answer3 && answer3.value) === normalize("SAFE VAULT")) {
      setLine(line3, "yes", "✅ That is it. SAFE VAULT.");
      markSolved("3");
      return;
    }
    tries[3] += 1;
    setLine(line3, "no", "Not yet. Tap the first letter of the code and read its partner.");
    if (tries[3] >= 2) {
      showHint("3");
    }
  }

  /* Level 4 */

  function bossLetters() {
    var seen = {};
    var out = [];
    BOSS_CIPHER.split("").forEach(function (letter) {
      if (/[A-Z]/.test(letter) && !seen[letter]) {
        seen[letter] = true;
        out.push(letter);
      }
    });
    return out;
  }

  function renderBossDecode() {
    if (!bossDecode) {
      return;
    }
    bossDecode.textContent = "";
    BOSS_CIPHER.split(" ").forEach(function (word) {
      var wordEl = document.createElement("span");
      wordEl.className = "boss-word";
      word.split("").forEach(function (letter) {
        var guess = state.boss[letter] || "";
        var slot = document.createElement("span");
        slot.className = "slot" + (guess ? "" : " is-blank");
        var top = document.createElement("span");
        top.className = "slot-cipher";
        top.textContent = letter;
        var bottom = document.createElement("span");
        bottom.className = "slot-guess";
        bottom.textContent = guess || "·";
        slot.appendChild(top);
        slot.appendChild(bottom);
        slot.setAttribute("aria-label", letter + " stands for " + (guess || "nothing yet"));
        wordEl.appendChild(slot);
      });
      bossDecode.appendChild(wordEl);
      bossDecode.appendChild(document.createTextNode(" "));
    });
  }

  function buildLetterGrid() {
    if (!letterGrid) {
      return;
    }
    letterGrid.textContent = "";
    bossLetters().forEach(function (letter) {
      var row = document.createElement("label");
      row.className = "letter-row";
      var from = document.createElement("span");
      from.className = "letter-cipher";
      from.textContent = letter;
      var arrow = document.createElement("span");
      arrow.className = "letter-arrow";
      arrow.textContent = "→";
      var select = document.createElement("select");
      select.setAttribute("data-cipher", letter);
      select.setAttribute("aria-label", "What letter does " + letter + " stand for?");
      var blank = document.createElement("option");
      blank.value = "";
      blank.textContent = "?";
      select.appendChild(blank);
      for (var i = 0; i < ALPHABET.length; i += 1) {
        var option = document.createElement("option");
        option.value = ALPHABET.charAt(i);
        option.textContent = ALPHABET.charAt(i);
        select.appendChild(option);
      }
      select.value = state.boss[letter] || "";
      select.addEventListener("change", function () {
        var key = select.getAttribute("data-cipher");
        if (select.value) {
          state.boss[key] = select.value;
        } else {
          delete state.boss[key];
        }
        persist();
        renderBossDecode();
        autoCheckBoss();
      });
      row.appendChild(from);
      row.appendChild(arrow);
      row.appendChild(select);
      letterGrid.appendChild(row);
    });
  }

  function bossDecoded() {
    var out = "";
    for (var i = 0; i < BOSS_CIPHER.length; i += 1) {
      var letter = BOSS_CIPHER.charAt(i);
      out += state.boss[letter] || " ";
    }
    return out;
  }

  function autoCheckBoss() {
    if (!bossSolved && normalize(bossDecoded()) === normalize(BOSS_PLAIN)) {
      bossSolved = true;
      setLine(line4, "yes", "✅ You cracked it. THE CAT LOCKS THE GATE.");
      markSolved("4");
    }
  }

  function checkBoss() {
    if (normalize(bossDecoded()) === normalize(BOSS_PLAIN)) {
      bossSolved = true;
      setLine(line4, "yes", "✅ You cracked it. THE CAT LOCKS THE GATE.");
      markSolved("4");
      return;
    }
    var blanks = bossLetters().filter(function (letter) {
      return !state.boss[letter];
    });
    tries[4] += 1;
    if (blanks.length) {
      setLine(line4, "no", "Not yet. " + blanks.length + " of the spy letters still have no guess.");
    } else {
      setLine(line4, "no", "Every letter has a guess, but it is not English yet. Look at the three-letter word that repeats.");
    }
    if (tries[4] >= 2) {
      showHint("4");
    }
  }

  function renderFrequency() {
    if (freqEnglish) {
      freqEnglish.textContent = "";
      ENGLISH.forEach(function (pair) {
        var row = document.createElement("p");
        row.className = "freq-row";
        row.innerHTML =
          '<span class="freq-name">' + pair[0] + "</span>" +
          '<span class="freq-track"><span class="freq-bar" style="width:' + (pair[1] / 12.7 * 100).toFixed(1) + '%"></span></span>' +
          '<span class="freq-count">' + pair[1] + "%</span>";
        freqEnglish.appendChild(row);
      });
    }
    if (freqPuzzle) {
      freqPuzzle.textContent = "";
      var counts = {};
      var total = 0;
      BOSS_CIPHER.split("").forEach(function (letter) {
        if (/[A-Z]/.test(letter)) {
          counts[letter] = (counts[letter] || 0) + 1;
          total += 1;
        }
      });
      var rows = Object.keys(counts).map(function (letter) {
        return [letter, counts[letter]];
      });
      rows.sort(function (a, b) {
        return b[1] - a[1];
      });
      rows.slice(0, 8).forEach(function (pair) {
        var row = document.createElement("p");
        row.className = "freq-row freq-prow";
        row.innerHTML =
          '<span class="freq-name">' + pair[0] + "</span>" +
          '<span class="freq-track"><span class="freq-bar" style="width:' + (pair[1] / 4 * 100).toFixed(1) + '%"></span></span>' +
          '<span class="freq-count">' + pair[1] + "×</span>";
        freqPuzzle.appendChild(row);
      });
      if (total === 0) {
        var empty = document.createElement("p");
        empty.textContent = "No letters counted yet.";
        freqPuzzle.appendChild(empty);
      }
    }
  }

  /* Wiring */

  wireHintButtons();

  root.querySelector('[data-check="1"]').addEventListener("click", checkReverse);
  root.querySelector('[data-check="3"]').addEventListener("click", checkMirror);

  [answer1, answer3].forEach(function (input) {
    if (!input) {
      return;
    }
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        if (input === answer1) {
          checkReverse();
        } else {
          checkMirror();
        }
      }
    });
  });

  if (caesarSlider) {
    caesarSlider.addEventListener("input", renderCaesar);
  }

  if (caesarNew) {
    caesarNew.addEventListener("click", function () {
      state.caesar = (state.caesar + 1) % CAESAR.length;
      caesarWon = false;
      persist();
      if (caesarSlider) {
        caesarSlider.value = "0";
      }
      var result = document.getElementById("result-2");
      if (result) {
        result.hidden = true;
      }
      var stamp = document.getElementById("solved-stamp-2");
      if (stamp) {
        stamp.textContent = "✅ Cracked: " + currentCaesar().plain;
      }
      renderCaesar();
      if (caesarSlider) {
        caesarSlider.focus();
      }
    });
  }

  if (bossCheck) {
    bossCheck.addEventListener("click", checkBoss);
  }

  if (bossFrequency) {
    bossFrequency.addEventListener("click", function () {
      var open = freqPanel && !freqPanel.hidden;
      if (freqPanel) {
        freqPanel.hidden = open;
      }
      bossFrequency.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      state = { solved: {}, boss: {}, caesar: 0 };
      bossSolved = false;
      caesarWon = false;
      tries = { 1: 0, 3: 0, 4: 0 };
      try {
        window.localStorage.removeItem(STORE);
      } catch (err) {
        /* Nothing to clear. */
      }
      ["1", "2", "3", "4"].forEach(function (level) {
        var result = document.getElementById("result-" + level);
        var hint = document.getElementById("hint-" + level);
        var chip = document.getElementById("level-status-" + level);
        var card = document.getElementById("level-" + level);
        if (result) {
          result.hidden = true;
        }
        if (hint) {
          hint.hidden = true;
        }
        var hintButton = root.querySelector('[data-hint="' + level + '"]');
        if (hintButton) {
          hintButton.setAttribute("aria-expanded", "false");
        }
        if (chip) {
          chip.textContent = "Unsolved";
          chip.classList.remove("is-solved");
        }
        if (card) {
          card.classList.remove("is-solved");
        }
      });
      if (answer1) {
        answer1.value = "";
      }
      if (answer3) {
        answer3.value = "";
      }
      setLine(line1, "", "");
      setLine(line3, "", "");
      setLine(line4, "", "");
      state.boss = {};
      buildLetterGrid();
      renderBossDecode();
      if (caesarSlider) {
        caesarSlider.value = "0";
      }
      renderCaesar();
      renderTracker();
    });
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.solved === "object" && data.solved) {
        state.solved = data.solved;
      }
      if (data && typeof data.boss === "object" && data.boss) {
        state.boss = data.boss;
      }
      if (data && typeof data.caesar === "number") {
        state.caesar = data.caesar % CAESAR.length;
      }
    } catch (err) {
      state = { solved: {}, boss: {}, caesar: 0 };
    }
  }

  load();
  buildMirror();
  buildLetterGrid();
  renderBossDecode();
  renderFrequency();
  if (caesarSlider) {
    caesarSlider.value = "0";
  }
  renderCaesar();
  renderLevels();
  renderTracker();

  if (state.solved["2"]) {
    caesarWon = true;
    var stamp2 = document.getElementById("solved-stamp-2");
    if (stamp2) {
      stamp2.textContent = "✅ Cracked: " + currentCaesar().plain;
    }
  }
  if (state.solved["4"] || normalize(bossDecoded()) === normalize(BOSS_PLAIN)) {
    bossSolved = true;
    setLine(line4, "yes", "✅ You cracked it. THE CAT LOCKS THE GATE.");
  }
  if (countSolved() === 4) {
    tick("quiz");
    tick("done");
  }
})();
