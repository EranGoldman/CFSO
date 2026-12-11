(function () {
  var root = document.getElementById("cfso-passport");
  if (!root || root.getAttribute("data-ready") === "yes" || !window.CFSOCert) {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.passport.v1";
  var SKIP = "cfso.passport.skip";
  var slug = root.getAttribute("data-lesson") || "a1-01-passport";
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var plainCert = "/cert/";
  var CODENAMES = [
    "CyberFox",
    "ShieldSpark",
    "PixelHawk",
    "GateOtter",
    "LanternCub",
    "ByteBadger",
    "QuietPanda",
    "FortRobin",
    "KeySparrow",
    "HarborOwl",
    "MapleLock",
    "CloudMouse"
  ];
  var QUESTIONS = [
    {
      prompt: "Who is allowed to approve a payment card?",
      choices: [
        "A parent.",
        "You, if the page says the trial is free.",
        "Whoever is holding the card."
      ],
      answer: 0,
      yes: "Yes! A parent approves the card. You do not type it.",
      hint: "Try again. A parent approves the card, even when a page says the trial is free."
    },
    {
      prompt: "On a real account, who types the password?",
      choices: [
        "A parent. You read and point.",
        "You, so you can learn the keys.",
        "A friend who is good with computers."
      ],
      answer: 0,
      yes: "Yes! That is the co-pilot rule.",
      hint: "Try again. You read and point. A parent types secrets."
    },
    {
      prompt: "Which one is a real mission?",
      choices: [
        "Read the rule aloud, write Cadet on paper, and ask a parent to sign it.",
        "Tick every box on this page and stop.",
        "Change the Wi-Fi name as a joke."
      ],
      answer: 0,
      yes: "Yes! The quick check is done. Your certificate is unlocked.",
      hint: "Try again. A mission is a real task in the house. Ticking a box is not the mission."
    }
  ];

  var state = { rules: {}, quiz: false, skip: false, cert: false };
  var questionIndex = 0;
  var previewSeq = 0;
  var currentMatrix = null;
  var issued = todayISO();

  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var ruleCount = document.getElementById("rule-count");
  var pledge = document.getElementById("pledge-done");
  var cards = root.querySelectorAll(".rule-card");
  var quizApp = document.getElementById("quiz-app");
  var quizCount = document.getElementById("quiz-count");
  var quizPrompt = document.getElementById("quiz-prompt");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizNext = document.getElementById("quiz-next");
  var quizPassed = document.getElementById("quiz-passed");
  var skipButton = document.getElementById("skip-cert");
  var lockNote = document.getElementById("cert-lock");
  var tools = document.getElementById("cert-tools");
  var nameInput = document.getElementById("codename");
  var nameLabel = document.getElementById("codename-label");
  var parentInput = document.getElementById("parent-name-ok");
  var randomButton = document.getElementById("random-codename");
  var modeNote = document.getElementById("name-mode-note");
  var nameOut = document.getElementById("cert-name");
  var dateOut = document.getElementById("cert-date");
  var stamp = document.getElementById("cert-stamp");
  var qrHost = document.getElementById("cert-qr");
  var openLink = document.getElementById("cert-open");
  var certStatus = document.getElementById("cert-status");
  var printButton = document.getElementById("cert-print");
  var pngButton = document.getElementById("cert-png");
  var pdfButton = document.getElementById("cert-pdf");
  var badgeNote = document.getElementById("badge-note");
  var progressBox = document.getElementById("cfso-progress");

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1);
    var day = String(now.getDate());
    if (month.length < 2) {
      month = "0" + month;
    }
    if (day.length < 2) {
      day = "0" + day;
    }
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function prettyDate(iso) {
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var bits = String(iso || "").split("-");
    var monthIndex = Number(bits[1]) - 1;
    if (!bits[2] || monthIndex < 0 || monthIndex > 11) {
      return iso;
    }
    return Number(bits[2]) + " " + months[monthIndex] + " " + bits[0];
  }

  function certBase() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.origin + "/cert/";
    }
    return root.getAttribute("data-cert-base") || plainCert;
  }

  function rulesDone() {
    var ids = ["r1", "r2", "r3", "r4", "r5"];
    var i;
    for (i = 0; i < ids.length; i += 1) {
      if (!state.rules[ids[i]]) {
        return false;
      }
    }
    return true;
  }

  function stepCount() {
    return (rulesDone() ? 1 : 0) + (state.quiz ? 1 : 0) + (state.cert ? 1 : 0);
  }

  function renderBar() {
    var n = stepCount();
    var label;
    if (n === 3) {
      label = "All 3 steps are done.";
    } else if (!rulesDone()) {
      label = n + " of 3 done. Next: read the rules.";
    } else if (!state.quiz) {
      label = n + " of 3 done. Next: pass the quick check.";
    } else {
      label = n + " of 3 done. Next: make your certificate.";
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
    if (badgeNote) {
      badgeNote.textContent = state.cert
        ? "The Cadet certificate is unlocked on this page. A parent can still sign the paper."
        : "Cadet is your rank from the start. Make the certificate on this page. That is the prize for this lesson.";
    }
  }

  function persist() {
    var parentOk = !!(parentInput && parentInput.checked);
    var name = nameInput ? nameInput.value.trim() : "";
    var keepName = !parentOk && window.CFSOCert.nameOk(name);
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        rules: state.rules,
        quiz: !!state.quiz,
        cert: keepName,
        codename: keepName ? name : ""
      }));
    } catch (err) {
      /* Private browsing can block storage. The page still works. */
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
    }
    if (state.cert) {
      tick("done");
    }
  }

  function syncQuizFromBox() {
    if (!progressBox) {
      return;
    }
    var quizBox = progressBox.querySelector('input[data-key="quiz"]');
    if (quizBox && quizBox.checked) {
      state.quiz = true;
    }
  }

  function paintRule(card) {
    var id = card.getAttribute("data-rule");
    var on = !!state.rules[id];
    var button = card.querySelector(".rule-accept");
    card.classList.toggle("is-accepted", on);
    if (!button) {
      return;
    }
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.textContent = on ? "Accepted" : "I accept this rule!";
    button.disabled = !!state.quiz;
  }

  function paintRules() {
    var accepted = 0;
    var i;
    for (i = 0; i < cards.length; i += 1) {
      paintRule(cards[i]);
      if (state.rules[cards[i].getAttribute("data-rule")]) {
        accepted += 1;
      }
    }
    if (ruleCount) {
      ruleCount.textContent = accepted + " of 5 rules accepted.";
    }
    if (pledge) {
      pledge.hidden = accepted !== 5;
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
    if (!item || !quizOptions || !quizPrompt) {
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
      quizNext.textContent = questionIndex + 1 === QUESTIONS.length ? "Open my certificate" : "Next question";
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
    if (skipButton) {
      skipButton.hidden = true;
    }
  }

  function scrollToCert() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var section = document.getElementById("certificate-builder");
    if (section) {
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    if (nameInput) {
      nameInput.focus();
    }
  }

  function setLocked(locked) {
    if (tools) {
      tools.classList.toggle("is-locked", locked);
      if (locked) {
        tools.setAttribute("inert", "");
      } else {
        tools.removeAttribute("inert");
      }
    }
    if (lockNote) {
      lockNote.hidden = !locked;
    }
  }

  function syncNameMode() {
    var parentOk = !!(parentInput && parentInput.checked);
    if (nameLabel) {
      nameLabel.textContent = parentOk ? "First name a parent approved" : "Secret CFSO codename";
    }
    if (nameInput) {
      nameInput.placeholder = parentOk ? "First name" : "CyberFox";
    }
    if (modeNote) {
      modeNote.textContent = parentOk
        ? "This name stays on the paper and on this screen. It is left out of the square."
        : "The square carries the codename only.";
    }
    if (randomButton) {
      randomButton.disabled = parentOk;
    }
  }

  function showWaitingQr() {
    currentMatrix = null;
    if (!qrHost) {
      return;
    }
    qrHost.textContent = "";
    var waiting = document.createElement("p");
    waiting.className = "qr-waiting";
    waiting.textContent = "Add a name";
    qrHost.appendChild(waiting);
  }

  function setActions(ready) {
    if (printButton) {
      printButton.disabled = !ready;
    }
    if (pngButton) {
      pngButton.disabled = !ready;
    }
    if (pdfButton) {
      pdfButton.disabled = !ready;
    }
  }

  function updateCertificate() {
    var seq = previewSeq + 1;
    previewSeq = seq;
    var parentOk = !!(parentInput && parentInput.checked);
    var name = nameInput ? nameInput.value.trim() : "";
    var ready = window.CFSOCert.nameOk(name);
    if (dateOut) {
      dateOut.textContent = "Issued " + prettyDate(issued);
    }
    if (nameOut) {
      nameOut.textContent = ready ? name : "Your codename";
      nameOut.classList.toggle("is-placeholder", !ready);
    }
    if (stamp) {
      stamp.textContent = "Cadet certificate";
    }
    state.cert = ready;
    persist();
    renderBar();
    applyPointTicks();
    if (!ready) {
      showWaitingQr();
      setActions(false);
      if (openLink) {
        openLink.href = plainCert;
      }
      if (certStatus) {
        certStatus.textContent = "";
      }
      return;
    }
    var payload = { v: 1, k: "cadet", d: issued, m: parentOk ? "paper" : "code" };
    if (!parentOk) {
      payload.n = name;
    }
    window.CFSOCert.signPayload(payload).then(function (signed) {
      if (seq !== previewSeq) {
        return;
      }
      var url = signed.url || window.CFSOCert.checkUrl(certBase(), signed.token);
      currentMatrix = window.CFSOCert.qrMatrix(url);
      var drew = qrHost ? window.CFSOCert.paintQr(qrHost, currentMatrix) : false;
      if (stamp) {
        stamp.textContent = signed.verified ? "Checked" : "Cadet certificate";
      }
      if (openLink) {
        openLink.href = url;
      }
      if (certStatus) {
        certStatus.textContent = drew
          ? ""
          : "The square could not be drawn. You can still print the name.";
      }
      setActions(true);
    }).catch(function () {
      if (seq !== previewSeq) {
        return;
      }
      showWaitingQr();
      setActions(true);
      if (certStatus) {
        certStatus.textContent = "The check link could not be made. You can still print the name.";
      }
    });
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || "").split(" ");
    var lines = [];
    var line = "";
    var i;
    for (i = 0; i < words.length; i += 1) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) {
      lines.push(line);
    }
    return lines;
  }

  function drawCertificate() {
    var canvas = document.createElement("canvas");
    canvas.width = 2000;
    canvas.height = 1400;
    var ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, 1000, 700);
    ctx.strokeStyle = "#ff8ab4";
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, 960, 660);
    ctx.strokeStyle = "#1c1233";
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 920, 620);
    ctx.fillStyle = "#1c1233";
    ctx.textAlign = "left";
    ctx.font = "700 28px Verdana, sans-serif";
    ctx.fillText("CFSO", 70, 90);
    ctx.font = "700 40px Verdana, sans-serif";
    ctx.fillText("Cadet CFSO Certificate", 70, 145);
    var name = nameOut ? nameOut.textContent : "";
    var size = 54;
    ctx.font = "700 " + size + "px Verdana, sans-serif";
    while (size > 28 && ctx.measureText(name).width > 620) {
      size -= 2;
      ctx.font = "700 " + size + "px Verdana, sans-serif";
    }
    ctx.fillText(name, 70, 230);
    ctx.font = "400 24px Verdana, sans-serif";
    ctx.fillText(document.getElementById("cert-rank").textContent, 70, 280);
    ctx.fillText(dateOut ? dateOut.textContent : "", 70, 320);
    ctx.save();
    ctx.translate(210, 430);
    ctx.rotate(-8 * Math.PI / 180);
    ctx.strokeStyle = "#0c6a3e";
    ctx.lineWidth = 6;
    ctx.strokeRect(-120, -40, 250, 90);
    ctx.fillStyle = "#04240c";
    ctx.font = "700 22px Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText((stamp && stamp.textContent) || "Cadet certificate", 5, 12);
    ctx.restore();
    if (currentMatrix) {
      var quiet = 4;
      var n = currentMatrix.length;
      var span = n + quiet * 2;
      var qrSize = 210;
      var cell = qrSize / span;
      var originX = 730;
      var originY = 250;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(originX, originY, qrSize, qrSize);
      ctx.fillStyle = "#1c1233";
      var r;
      var c;
      for (r = 0; r < n; r += 1) {
        for (c = 0; c < n; c += 1) {
          if (currentMatrix[r][c]) {
            ctx.fillRect(originX + (c + quiet) * cell, originY + (r + quiet) * cell, cell, cell);
          }
        }
      }
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "#1c1233";
    ctx.font = "400 20px Verdana, sans-serif";
    var disclaimer = document.getElementById("cert-disclaimer").textContent;
    var lines = wrapText(ctx, disclaimer, 860);
    var y = 560;
    var lineIndex;
    for (lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      ctx.fillText(lines[lineIndex], 70, y);
      y += 28;
    }
    ctx.fillText("Scan the square to open the check page. The link does not carry a real name.", 70, y + 8);
    return canvas;
  }

  function downloadDataUrl(url, filename) {
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function bytesToDataUrl(bytes, mime) {
    var bin = "";
    var step = 0x2000;
    var i;
    for (i = 0; i < bytes.length; i += step) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    return "data:" + mime + ";base64," + btoa(bin);
  }

  cards.forEach(function (card) {
    var button = card.querySelector(".rule-accept");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var id = card.getAttribute("data-rule");
      if (state.quiz && state.rules[id]) {
        return;
      }
      state.rules[id] = !state.rules[id];
      paintRules();
      persist();
      renderBar();
    });
  });

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (questionIndex + 1 >= QUESTIONS.length) {
        state.quiz = true;
        paintRules();
        persist();
        showPassed();
        setLocked(false);
        renderBar();
        applyPointTicks();
        scrollToCert();
        return;
      }
      questionIndex += 1;
      renderQuestion();
    });
  }

  if (skipButton) {
    skipButton.addEventListener("click", function () {
      state.skip = true;
      try {
        window.sessionStorage.setItem(SKIP, "yes");
      } catch (err) {
        /* The skip still works for this click. */
      }
      setLocked(false);
      scrollToCert();
    });
  }

  if (nameInput) {
    nameInput.addEventListener("input", updateCertificate);
  }
  if (parentInput) {
    parentInput.addEventListener("change", function () {
      if (nameInput) {
        nameInput.value = "";
      }
      syncNameMode();
      updateCertificate();
    });
  }
  if (randomButton) {
    randomButton.addEventListener("click", function () {
      if (parentInput) {
        parentInput.checked = false;
      }
      syncNameMode();
      if (nameInput) {
        nameInput.value = nextCodename(nameInput.value.trim());
        nameInput.focus();
      }
      updateCertificate();
    });
  }
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }
  if (pngButton) {
    pngButton.addEventListener("click", function () {
      downloadDataUrl(drawCertificate().toDataURL("image/png"), "cfso-cadet-certificate.png");
    });
  }
  if (pdfButton) {
    pdfButton.addEventListener("click", function () {
      var canvas = drawCertificate();
      var jpegUrl = canvas.toDataURL("image/jpeg", 0.92);
      var bin = atob(jpegUrl.split(",")[1]);
      var bytes = new Uint8Array(bin.length);
      var i;
      for (i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      var pdf = window.CFSOCert.buildPdf(bytes, canvas.width, canvas.height);
      downloadDataUrl(bytesToDataUrl(pdf, "application/pdf"), "cfso-cadet-certificate.pdf");
    });
  }

  function nextCodename(current) {
    var pool = CODENAMES.filter(function (item) {
      return item !== current;
    });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
      if (data && typeof data.rules === "object" && data.rules) {
        state.rules = data.rules;
      }
      state.quiz = !!data.quiz;
      if (nameInput && typeof data.codename === "string" && window.CFSOCert.nameOk(data.codename)) {
        nameInput.value = data.codename;
      }
    } catch (err) {
      state.rules = {};
    }
    try {
      state.skip = window.sessionStorage.getItem(SKIP) === "yes";
    } catch (err2) {
      state.skip = false;
    }
  }

  if (progressBox) {
    progressBox.addEventListener("cfso-progress-shown", function () {
      var before = state.quiz;
      syncQuizFromBox();
      if (state.quiz && !before) {
        showPassed();
        setLocked(false);
        paintRules();
      }
      applyPointTicks();
      renderBar();
    });
  }

  load();
  syncQuizFromBox();
  syncNameMode();
  paintRules();
  if (state.quiz) {
    showPassed();
  } else {
    renderQuestion();
  }
  setLocked(!(state.quiz || state.skip));
  updateCertificate();
  renderBar();
  applyPointTicks();
})();
