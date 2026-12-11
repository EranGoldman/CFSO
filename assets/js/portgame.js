/* Doorbell Dash: the optional common-ports game.
   Everything runs in the browser. No network calls, no port scanning. */

(function () {
  "use strict";

  var root = document.getElementById("cfso-portgame");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var BEST_KEY = "cfso.portgame.best.v1";
  var STICKER_KEY = "cfso.portgame.sticker.v1";
  var ROUNDS = 10;
  var PASS_RATE = 0.8;

  /* The nine doors. Every number here is the standard one. ------------------ */

  var PORTS = [
    {
      door: "443",
      name: "HTTPS",
      job: "Locked, encrypted web traffic ✅",
      note: "The padlock door. Everything you send is scrambled on the way.",
      tone: "safe",
      near: ["80", "22"],
      prompts: [
        "A packet wants to load a bank or course site with the green padlock.",
        "The address bar shows a padlock beside a shop's name.",
        "A parent logs in to a site, and the whole page is encrypted."
      ]
    },
    {
      door: "80",
      name: "HTTP",
      job: "Old unlocked web traffic ⚠️",
      note: "No encryption. Anyone on the path can read the page and anything typed.",
      tone: "warn",
      near: ["443", "21"],
      prompts: [
        "An old website has no padlock, and everything is sent in plain sight.",
        "A museum of very old web pages answers on the unlocked door.",
        "A page loads with no encryption at all, so a stranger could read it."
      ]
    },
    {
      door: "53",
      name: "DNS",
      job: "The city phonebook 📖",
      note: "Turns a name like cfso.online into a house number. No phonebook, no websites.",
      tone: "plain",
      near: ["443", "67 / 68"],
      prompts: [
        "Your laptop needs to look up cfso.online's IP address in the phonebook.",
        "A game asks, what number belongs to this website name?",
        "The browser has a name but no address yet, so it asks the phonebook."
      ]
    },
    {
      door: "22",
      name: "SSH",
      job: "Encrypted admin back door 🛠️",
      note: "A typed login on a far computer, wrapped in encryption. Arc 4 territory.",
      tone: "plain",
      near: ["21", "3389"],
      prompts: [
        "An admin wants an encrypted terminal login into a Linux server.",
        "Someone wants to type commands on a far computer, safely.",
        "A Raspberry Pi at home waits for an encrypted text login."
      ]
    },
    {
      door: "21",
      name: "FTP",
      job: "Old unlocked file chute ⚠️",
      note: "Sends files and passwords with no encryption. Replacement: SFTP on 22.",
      tone: "warn",
      near: ["22", "80"],
      prompts: [
        "Someone tries to send files over an old unlocked chute with zero encryption.",
        "A file-transfer site asks for a password in plain sight, with no padlock.",
        "An old upload tool sends a password that anyone on the path can read."
      ]
    },
    {
      door: "587",
      name: "SMTP",
      job: "Outgoing email truck 📮",
      note: "Hands a new message to the mail server. Port 25 does the older hop.",
      tone: "plain",
      near: ["53", "80"],
      prompts: [
        "Your email app hands a brand-new message to the outgoing mail truck.",
        "A message is on its way out of the house, not coming in.",
        "The send button presses, and your mail server takes the letter."
      ]
    },
    {
      door: "67 / 68",
      name: "DHCP",
      job: "Hands out local house numbers 🏘️",
      note: "The doorman who gives a new device its IP, gateway, and DNS on the home street.",
      tone: "plain",
      near: ["53", "22"],
      prompts: [
        "A new laptop joins the Wi-Fi and needs a house number on the local street, automatically.",
        "A phone connects and is handed an address, a gateway, and a DNS server.",
        "A device has no address yet, so it asks the network doorman."
      ]
    },
    {
      door: "3389",
      name: "RDP",
      job: "Remote desktop 🚨 never public",
      note: "Shows and controls a whole Windows desktop. Exposed to the internet, it is scanned constantly.",
      tone: "warn",
      near: ["22", "443"],
      prompts: [
        "A program wants to show and control a whole remote Windows desktop.",
        "Someone needs to see the far computer's screen, not just a text prompt.",
        "A support tool takes over the mouse and screen of another machine."
      ]
    },
    {
      door: "25565",
      name: "Minecraft",
      job: "Bonus game server door 🎮",
      note: "The default Minecraft server port. A fun one, and a real one.",
      tone: "plain",
      near: ["443", "3389"],
      prompts: [
        "A friend invites you to join a local Minecraft server.",
        "A blocky game server opens its default door for players.",
        "A game server says join me at this address and this number."
      ]
    }
  ];

  var CORE = ["443", "80", "53", "22"];

  /* Small helpers ---------------------------------------------------------- */

  function el(id) {
    return document.getElementById(id);
  }

  function shuffle(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function byDoor(door) {
    for (var i = 0; i < PORTS.length; i += 1) {
      if (PORTS[i].door === door) {
        return PORTS[i];
      }
    }
    return null;
  }

  function readStore(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* A blocked store just means no saved best score. */
    }
  }

  var best = readStore(BEST_KEY, { rookie: 0, pro: 0 });
  if (!best || typeof best !== "object") {
    best = { rookie: 0, pro: 0 };
  }
  var hasSticker = readStore(STICKER_KEY, false) === true;

  /* DOM ------------------------------------------------------------------- */

  var hudRound = el("hud-round");
  var hudScore = el("hud-score");
  var hudStreak = el("hud-streak");
  var hudBest = el("hud-best");
  var tabs = root.querySelectorAll(".mode-tab");
  var panelStudy = el("panel-study");
  var panelGame = el("panel-game");
  var flipGrid = el("flip-grid");
  var gameBoard = el("game-board");
  var summary = el("summary");
  var roundFlash = el("round-flash");
  var packetCard = el("packet-card");
  var packetPrompt = el("packet-prompt");
  var packetAsk = el("packet-ask");
  var optionGrid = el("option-grid");
  var feedback = el("game-feedback");
  var nextButton = el("game-next");
  var quitButton = el("game-quit");
  var summaryTitle = el("summary-title");
  var summaryScore = el("summary-score");
  var summaryAccuracy = el("summary-accuracy");
  var summaryStreak = el("summary-streak");
  var summaryBest = el("summary-best");
  var summaryReview = el("summary-review");
  var summarySticker = el("summary-sticker");
  var stickerLock = el("sticker-lock");
  var stickerWin = el("sticker-win");
  var mascotSrc = root.getAttribute("data-mascot") || "/assets/img/mascot.svg";

  var state = {
    mode: "study",
    round: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    deck: [],
    current: null,
    answered: false,
    finished: false,
    missed: []
  };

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

  /* Study hall ------------------------------------------------------------ */

  function buildFlipCards() {
    if (!flipGrid || flipGrid.getAttribute("data-built") === "yes") {
      return;
    }
    flipGrid.setAttribute("data-built", "yes");
    PORTS.forEach(function (port) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card is-" + port.tone;
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("data-door", port.door);

      var front = document.createElement("span");
      front.className = "flip-face flip-front";
      front.innerHTML = '<span class="flip-door">' + port.door + '</span>' +
        '<span class="flip-name">' + port.name + '</span>' +
        '<span class="flip-peek">Tap to flip</span>';

      var back = document.createElement("span");
      back.className = "flip-face flip-back";
      back.innerHTML = '<span class="flip-door">Door ' + port.door + '</span>' +
        '<span class="flip-name">' + port.name + '</span>' +
        '<span class="flip-job">' + port.job + '</span>' +
        '<span class="flip-note">' + port.note + '</span>';

      card.appendChild(front);
      card.appendChild(back);
      card.setAttribute("aria-label", "Door " + port.door + ", " + port.name + ". Tap to flip.");
      card.addEventListener("click", function () {
        var flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      });
      flipGrid.appendChild(card);
    });
  }

  /* Mode switching -------------------------------------------------------- */

  function setPanel(mode) {
    var study = mode === "study";
    if (panelStudy) {
      panelStudy.hidden = !study;
    }
    if (panelGame) {
      panelGame.hidden = study;
    }
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-mode") === mode;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
    });
  }

  function renderBest() {
    if (!hudBest) {
      return;
    }
    var key = state.mode === "pro" ? "pro" : "rookie";
    var value = state.mode === "study"
      ? Math.max(best.rookie || 0, best.pro || 0)
      : (best[key] || 0);
    hudBest.textContent = String(value);
  }

  function updateHud() {
    if (hudRound) {
      var shown = state.deck.length ? Math.min(state.round + 1, ROUNDS) : 0;
      hudRound.textContent = shown + " / " + ROUNDS;
    }
    if (hudScore) {
      hudScore.textContent = String(state.score);
    }
    if (hudStreak) {
      hudStreak.textContent = String(state.streak);
    }
    renderBest();
  }

  /* Deck building --------------------------------------------------------- */

  function buildDeck(mode) {
    var pool = mode === "rookie" ? PORTS.filter(function (p) { return CORE.indexOf(p.door) !== -1; }) : PORTS;
    var deck = [];
    pool.forEach(function (port) {
      port.prompts.forEach(function (text) {
        deck.push({ port: port, text: text, style: "door" });
      });
      deck.push({ port: port, text: "A packet knocks on Door " + port.door + ".", style: "name" });
    });
    deck = shuffle(deck);
    if (deck.length >= ROUNDS) {
      return deck.slice(0, ROUNDS);
    }
    /* Top up by cycling if a future bank ever gets small. */
    var out = [];
    while (out.length < ROUNDS) {
      out = out.concat(shuffle(deck));
    }
    return out.slice(0, ROUNDS);
  }

  function optionPool(mode) {
    return mode === "rookie" ? PORTS.filter(function (p) { return CORE.indexOf(p.door) !== -1; }) : PORTS;
  }

  function buildOptions(item, mode) {
    var port = item.port;
    var pool = optionPool(mode);
    var chosen = [port];

    /* Prefer the doors that are easy to mix up: that is where the learning is. */
    port.near.forEach(function (nearDoor) {
      if (chosen.length >= 4) {
        return;
      }
      var near = null;
      for (var i = 0; i < pool.length; i += 1) {
        if (pool[i].door === nearDoor) {
          near = pool[i];
        }
      }
      if (near && chosen.indexOf(near) === -1) {
        chosen.push(near);
      }
    });

    var others = shuffle(pool.filter(function (p) { return chosen.indexOf(p) === -1; }));
    while (chosen.length < 4 && others.length) {
      chosen.push(others.shift());
    }
    return shuffle(chosen);
  }

  /* One round ------------------------------------------------------------- */

  function startGame(mode) {
    state.mode = mode;
    state.round = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correct = 0;
    state.missed = [];
    state.deck = buildDeck(mode);
    state.current = null;
    state.answered = false;
    state.finished = false;
    if (gameBoard) {
      gameBoard.hidden = false;
    }
    if (summary) {
      summary.hidden = true;
    }
    if (quitButton) {
      quitButton.hidden = false;
    }
    setPanel(mode);
    updateHud();
    renderRound();
  }

  function renderRound() {
    var item = state.deck[state.round];
    if (!item) {
      return;
    }
    state.current = item;
    state.answered = false;
    var port = item.port;
    var askDoor = item.style === "door";

    if (roundFlash) {
      roundFlash.textContent = "Round " + (state.round + 1) + " of " + ROUNDS + " · " + (state.mode === "rookie" ? "Rookie" : "Pro") + " doorman";
    }
    if (packetPrompt) {
      packetPrompt.textContent = item.text;
    }
    if (packetAsk) {
      packetAsk.textContent = askDoor ? "Which door number does it want?" : "What program lives behind that door?";
    }
    if (packetCard) {
      packetCard.setAttribute("data-answer", askDoor ? port.door : port.name);
      packetCard.setAttribute("data-style", item.style);
    }
    if (feedback) {
      feedback.textContent = "";
      feedback.className = "game-feedback";
    }
    if (nextButton) {
      nextButton.hidden = true;
      nextButton.textContent = state.round + 1 === ROUNDS ? "See how I did" : "Next packet";
    }
    if (optionGrid) {
      optionGrid.textContent = "";
    }
    updateHud();

    buildOptions(item, state.mode).forEach(function (option) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option-door";
      var value = askDoor ? option.door : option.name;
      var sub = askDoor ? option.name : "Door " + option.door;
      button.setAttribute("data-value", value);
      button.innerHTML = '<span class="option-value">' + value + '</span><span class="option-name">' + sub + '</span>';
      button.setAttribute("aria-label", value + ", " + sub);
      button.addEventListener("click", function () {
        answer(button, option);
      });
      optionGrid.appendChild(button);
    });
  }

  function answer(button, option) {
    if (state.answered || !state.current) {
      return;
    }
    state.answered = true;
    var item = state.current;
    var port = item.port;
    var askDoor = item.style === "door";
    var right = option === port;
    var buttons = optionGrid ? optionGrid.querySelectorAll(".option-door") : [];

    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].disabled = true;
    }

    if (right) {
      state.correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      var gained = state.streak >= 3 ? 15 : 10;
      state.score += gained;
      button.classList.add("is-right");

      var pop = document.createElement("span");
      pop.className = "score-pop";
      pop.textContent = "+" + gained + (gained > 10 ? " streak!" : "");
      button.appendChild(pop);

      if (feedback) {
        feedback.textContent = "";
        var good = mascotLine("Right door! " + port.door + " is " + port.name + ".");
        var fact = document.createElement("span");
        fact.className = "fb-fact";
        fact.textContent = port.note;
        var speech = good.querySelector(".speech");
        if (speech) {
          speech.appendChild(fact);
        }
        feedback.appendChild(good);
      }
    } else {
      state.streak = 0;
      state.missed.push(port);
      button.classList.add("is-wrong");
      for (var j = 0; j < buttons.length; j += 1) {
        if (buttons[j].getAttribute("data-value") === (askDoor ? port.door : port.name)) {
          buttons[j].classList.add("is-right");
        } else if (buttons[j] !== button) {
          buttons[j].classList.add("is-faded");
        }
      }
      if (feedback) {
        feedback.textContent = "";
        var why = port.note;
        var hint = "Close! " + (askDoor
          ? "The right door was " + port.door + " (" + port.name + ")."
          : "Door " + port.door + " is " + port.name + ".") + " " + why;
        feedback.appendChild(mascotLine(hint));
      }
    }

    updateHud();
    if (nextButton) {
      nextButton.hidden = false;
      nextButton.focus();
    }
  }

  function nextRound() {
    if (state.round + 1 >= ROUNDS) {
      finishGame();
      return;
    }
    state.round += 1;
    renderRound();
  }

  function finishGame() {
    var accuracy = Math.round((state.correct / ROUNDS) * 100);
    var key = state.mode === "pro" ? "pro" : "rookie";
    if (state.score > (best[key] || 0)) {
      best[key] = state.score;
      writeStore(BEST_KEY, best);
    }
    var earned = accuracy >= PASS_RATE * 100;
    if (earned && !hasSticker) {
      hasSticker = true;
      writeStore(STICKER_KEY, true);
    }

    if (gameBoard) {
      gameBoard.hidden = true;
    }
    if (summary) {
      summary.hidden = false;
    }
    state.finished = true;
    if (roundFlash) {
      roundFlash.textContent = "";
    }

    if (summaryTitle) {
      summaryTitle.textContent = accuracy === 100
        ? "Perfect shift! Every packet found its door."
        : earned
          ? "Doorbell Boss shift. That is a real doorman."
          : accuracy >= 50
            ? "Good shift. A few doors still need a look."
            : "Training shift. The Study Hall is right there.";
    }
    if (summaryScore) {
      summaryScore.textContent = String(state.score);
    }
    if (summaryAccuracy) {
      summaryAccuracy.textContent = accuracy + "%";
    }
    if (summaryStreak) {
      summaryStreak.textContent = String(state.bestStreak);
    }
    if (summaryBest) {
      summaryBest.textContent = String(best[key] || 0);
    }

    if (summaryReview) {
      summaryReview.textContent = "";
      var head = document.createElement("p");
      if (!state.missed.length) {
        head.textContent = "No missed doors. Ten out of ten.";
        summaryReview.appendChild(head);
      } else {
        head.textContent = "Worth another look:";
        summaryReview.appendChild(head);
        var list = document.createElement("ul");
        var seen = {};
        state.missed.forEach(function (port) {
          if (seen[port.door]) {
            return;
          }
          seen[port.door] = true;
          var li = document.createElement("li");
          li.textContent = "Door " + port.door + " — " + port.name + ": " + port.job + ".";
          list.appendChild(li);
        });
        summaryReview.appendChild(list);
        var tip = document.createElement("p");
        tip.textContent = "Flip those doors over in the Study Hall, then take a second shift.";
        summaryReview.appendChild(tip);
      }
    }

    if (summarySticker) {
      summarySticker.hidden = !earned;
    }
    renderSticker();
    renderBest();
    if (summary && summary.scrollIntoView) {
      summary.scrollIntoView({ block: "nearest" });
    }
  }

  function renderSticker() {
    if (stickerLock) {
      stickerLock.hidden = hasSticker;
    }
    if (stickerWin) {
      stickerWin.hidden = !hasSticker;
    }
  }

  /* Wiring ---------------------------------------------------------------- */

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      var mode = tab.getAttribute("data-mode");
      if (mode === "study") {
        setPanel("study");
        state.mode = "study";
        renderBest();
        return;
      }
      if (mode === state.mode && !state.finished) {
        return;
      }
      startGame(mode);
    });
    tab.addEventListener("keydown", function (event) {
      var step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) {
        return;
      }
      event.preventDefault();
      var next = (index + step + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });

  if (nextButton) {
    nextButton.addEventListener("click", nextRound);
  }

  if (quitButton) {
    quitButton.addEventListener("click", function () {
      setPanel("study");
      state.mode = "study";
      state.finished = true;
      renderBest();
    });
  }

  var summaryAgain = el("summary-again");
  if (summaryAgain) {
    summaryAgain.addEventListener("click", function () {
      startGame(state.mode === "study" ? "rookie" : state.mode);
    });
  }

  var summaryStudy = el("summary-study");
  if (summaryStudy) {
    summaryStudy.addEventListener("click", function () {
      setPanel("study");
      state.mode = "study";
      renderBest();
    });
  }

  var studyRookie = el("study-rookie");
  if (studyRookie) {
    studyRookie.addEventListener("click", function () {
      startGame("rookie");
    });
  }

  var studyPro = el("study-pro");
  if (studyPro) {
    studyPro.addEventListener("click", function () {
      startGame("pro");
    });
  }

  buildFlipCards();
  renderSticker();
  updateHud();
  setPanel("study");
})();
