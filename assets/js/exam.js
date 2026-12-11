(function () {
  var root = document.getElementById("cfso-exam");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.exam.a1.v1";
  var PASS = 12;
  var TOTAL = 15;

  var QUESTIONS = [
    {
      prompt: "A games forum asks for your name and school so other players can \"know you\". What is the CFSO move?",
      choices: [
        { t: "Use your CFSO codename, and share no school, town, or photo.", ok: true },
        { t: "Use your real name, so people know you are friendly.", ok: false },
        { t: "Use your real name, but add a funny emoji after it.", ok: false },
        { t: "Post your school name, but leave out your street.", ok: false }
      ],
      explain: "A codename keeps your real name, school, and town out of public posts. Public means anyone can read it, and it stays there.",
      label: "L1 · Passport and Codename",
      url: "/lessons/a1-01-passport/"
    },
    {
      prompt: "Which password is strongest AND easiest to picture?",
      choices: [
        { t: "purple-taco-rocket-llama", ok: true },
        { t: "Tr0ub4#9", ok: false },
        { t: "Alex2015!", ok: false },
        { t: "Iloveyou123", ok: false }
      ],
      explain: "Four random words make a long passphrase. Length beats clever letter swaps, and a picture in your head is easier to remember than a puzzle.",
      label: "L2 · Passwords and Passphrases",
      url: "/lessons/a1-02-passwords/"
    },
    {
      prompt: "Who owns the family password vault, and who holds the backup access?",
      choices: [
        { t: "A parent owns the vault, and a parent keeps the recovery access.", ok: true },
        { t: "The youngest kid owns it, so it is fair.", ok: false },
        { t: "Nobody owns it. The browser remembers everything.", ok: false },
        { t: "The internet company that sold the Wi-Fi.", ok: false }
      ],
      explain: "The vault is a parent-owned tool with a recovery plan. A kid can use it, but the owner and the spare key stay with an adult.",
      label: "L3 · The Family Vault",
      url: "/lessons/a1-03-family-vault/"
    },
    {
      prompt: "Which account is best for practising your first three keys in the vault?",
      choices: [
        { t: "A game or club account you use. Save it, then log out and back in to prove it works.", ok: true },
        { t: "The family bank account, to test it properly.", ok: false },
        { t: "The main family email, because it is the master key.", ok: false },
        { t: "A parent's work account, to save time.", ok: false }
      ],
      explain: "Start with kid or non-critical accounts. After saving, log out and back in, because a saved key that does not work is only a nice idea.",
      label: "L4 · Three Keys",
      url: "/lessons/a1-04-three-keys/"
    },
    {
      prompt: "Why is an authenticator app usually safer than a texted code, and where do the recovery codes go?",
      choices: [
        { t: "A text can be stolen or read from a phone; recovery codes go on paper in the envelope.", ok: true },
        { t: "Texts are slower, so the codes go into a photo on the phone.", ok: false },
        { t: "The app is safer, so the codes go into a note on the home screen.", ok: false },
        { t: "Both are the same, so the codes go into the email inbox.", ok: false }
      ],
      explain: "An app code lives on a device a thief does not have. Paper codes survive a lost phone. A screenshot or a note in the same phone does not.",
      label: "L5 · The Second Lock",
      url: "/lessons/a1-05-second-lock/"
    },
    {
      prompt: "A website has no passkey switch yet. What do you use, and where do passkeys actually live?",
      choices: [
        { t: "Use the password plus the second lock. Passkeys live in the device keychain or the vault.", ok: true },
        { t: "Wait for a passkey and use no lock until then.", ok: false },
        { t: "Use a passkey borrowed from a different website.", ok: false },
        { t: "Turn off the password and let the site remember you.", ok: false }
      ],
      explain: "Not every site supports passkeys yet. On a Mac, Firefox can ask macOS Keychain, or the vault extension supplies the passkey.",
      label: "L6 · Passkeys",
      url: "/lessons/a1-06-passkeys/"
    },
    {
      prompt: "Why is your email inbox called the \"master key\", and what is the main downside of email as a second lock?",
      choices: [
        { t: "Password resets arrive there, so guard it. A stolen email password can also open the emailed code.", ok: true },
        { t: "Email is the fastest app. The downside is it uses mobile data.", ok: false },
        { t: "Email is public. The downside is strangers can read it.", ok: false },
        { t: "Email is the master key because it holds the family photos.", ok: false }
      ],
      explain: "Almost every account can be reset through email. That is why email as a second lock is weak: one stolen password can open both the inbox and the code inside it.",
      label: "L7 · The Mailbox",
      url: "/lessons/a1-07-mailbox/"
    },
    {
      prompt: "A message says you are in huge trouble unless you reply in the next ten minutes. What is the ONLY right CFSO move?",
      choices: [
        { t: "Do not click or reply. Show a parent, then report and block.", ok: true },
        { t: "Reply politely and ask who they really are.", ok: false },
        { t: "Click the link, just to see whether it is real.", ok: false },
        { t: "Send a photo of your screen so a parent can check it later.", ok: false }
      ],
      explain: "Urgency is the trick. You do not negotiate with a scammer. An adult handles it, and the report button is the move.",
      label: "L8 · Phishing",
      url: "/lessons/a1-08-phish/"
    },
    {
      prompt: "A flashing website pop-up yells \"UPDATE NOW OR GET HACKED!\" Where do real updates actually live?",
      choices: [
        { t: "Close the pop-up. Real updates live in Settings or the app store.", ok: true },
        { t: "Click the pop-up fast, before the virus arrives.", ok: false },
        { t: "Reply to the pop-up with your password, to prove you are the owner.", ok: false },
        { t: "Turn the computer off and never update anything again.", ok: false }
      ],
      explain: "A pop-up in a browser tab is a stranger shouting. The real update button sits in Settings, System Update, or the official app store.",
      label: "L9 · Updates",
      url: "/lessons/a1-09-updates/"
    },
    {
      prompt: "Why turn off location sharing and watch the background of photos?",
      choices: [
        { t: "Both tell strangers where you are: the tag maps your day, and the background shows a school badge or street sign.", ok: true },
        { t: "Because photos look tidier without a background.", ok: false },
        { t: "Because location saves battery and backgrounds waste space.", ok: false },
        { t: "Because maps are only for adults.", ok: false }
      ],
      explain: "A location tag builds a map of your week. A photo background can show the school gate, a team badge, or the name of a street. Both are clues.",
      label: "L10 · Social Street Smarts",
      url: "/lessons/a1-10-social/"
    },
    {
      prompt: "What does the 1 in 3-2-1 backups mean, and why encrypt a drive before storing it at a grandparent's house?",
      choices: [
        { t: "One copy somewhere else. Encryption keeps the files unreadable if the drive is lost or borrowed.", ok: true },
        { t: "One copy only. Encryption makes the copy faster to open.", ok: false },
        { t: "One week between backups. Encryption saves disk space.", ok: false },
        { t: "One person owns every copy. Encryption hides the files from you too.", ok: false }
      ],
      explain: "Three copies, two kinds of storage, one of them somewhere else. Encryption means a lost drive is a locked box, not a lost diary.",
      label: "L11 · Three Copies",
      url: "/lessons/a1-11-three-copies/"
    },
    {
      prompt: "What actually proves a backup works during a Restore Drill?",
      choices: [
        { t: "You open a real file from the spare copy, and it works.", ok: true },
        { t: "You can see the backup folder in a list.", ok: false },
        { t: "The backup app says the copy finished.", ok: false },
        { t: "The drive is plugged in and its little light is on.", ok: false }
      ],
      explain: "A folder of files is not a restore. Opening one real file is the proof. A green light proves electricity, not a working copy.",
      label: "L12 · The Restore Drill",
      url: "/lessons/a1-12-restore/"
    },
    {
      prompt: "What must you NEVER do with the paper inside your sealed Break-Glass Envelope?",
      choices: [
        { t: "Never photograph it, copy it, or post it anywhere.", ok: true },
        { t: "Never open it together with a parent.", ok: false },
        { t: "Never keep it inside the house.", ok: false },
        { t: "Never write the date on the outside.", ok: false }
      ],
      explain: "The envelope is only strong while it is private. A photo syncs to the cloud and a post is forever. A parent opens the envelope when the family is locked out.",
      label: "L13 · The Break-Glass Envelope",
      url: "/lessons/a1-13-envelope/"
    },
    {
      prompt: "You step away from a school computer, or you find a random USB stick on the floor. What do you do?",
      choices: [
        { t: "Lock the screen before stepping away, and hand a found stick to an adult without plugging it in.", ok: true },
        { t: "Leave the screen open, and plug the stick in to see whose it is.", ok: false },
        { t: "Ask a friend to watch the screen instead of locking it.", ok: false },
        { t: "Take the stick home and try it on the family computer.", ok: false }
      ],
      explain: "Lock first, always. A found stick is a stranger's gift with unknown contents, so an adult takes it from there. Plugging it in is the one move you never make.",
      label: "L14 · Locks You Can Touch",
      url: "/lessons/a1-14-locks/"
    },
    {
      prompt: "Before donating or recycling an old tablet or Kindle, what is the safe order?",
      choices: [
        { t: "Verify a spare file opens, delete the accounts, wipe the device, then official e-waste recycling.", ok: true },
        { t: "Wipe first, check the backup later, then the household trash.", ok: false },
        { t: "Delete the app icon, then donate it with the account still open.", ok: false },
        { t: "Throw it in the household trash, then delete the accounts.", ok: false }
      ],
      explain: "Spare first, accounts second, wipe third, recycling last. Household trash is never an option, because the battery inside can start a fire.",
      label: "L15–L18 · Disk, Lost Devices, Map, Goodbye",
      url: "/lessons/a1-18-goodbye-gadget/"
    }
  ];

  var state = { deck: [], index: 0, answers: [], pick: null, passed: false };
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var progressBox = document.getElementById("cfso-progress");
  var intro = document.getElementById("exam-intro");
  var run = document.getElementById("exam-run");
  var result = document.getElementById("exam-result");
  var startButton = document.getElementById("exam-start");
  var lastLine = document.getElementById("exam-last");
  var countLine = document.getElementById("exam-count");
  var liveLine = document.getElementById("exam-live");
  var examBarFill = document.getElementById("exam-bar-fill");
  var promptLine = document.getElementById("exam-prompt");
  var optionsBox = document.getElementById("exam-options");
  var nextButton = document.getElementById("exam-next");
  var quitButton = document.getElementById("exam-quit");
  var passBox = document.getElementById("result-pass");
  var failBox = document.getElementById("result-fail");
  var passTitle = document.querySelector("#result-pass .exam-pass-title");
  var failTitle = document.querySelector("#result-fail .exam-fail-title");
  var passScore = document.getElementById("exam-pass-score");
  var failScore = document.getElementById("exam-fail-score");
  var missedList = document.getElementById("missed-list");
  var retakeButton = document.getElementById("exam-retake");
  var retakePass = document.getElementById("exam-retake-pass");
  var highfive = document.getElementById("exam-highfive");
  var highfiveNote = document.getElementById("exam-highfive-note");
  var passRetakeLine = document.getElementById("exam-pass-retake");
  var confettiBox = document.getElementById("confetti");

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function buildDeck() {
    state.deck = QUESTIONS.map(function (item) {
      return {
        prompt: item.prompt,
        choices: shuffle(item.choices.slice()),
        explain: item.explain,
        label: item.label,
        url: item.url
      };
    });
    state.index = 0;
    state.answers = [];
    state.pick = null;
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
    if (state.passed) {
      tick("quiz");
      tick("mission");
    }
  }

  function renderProgressBar() {
    var boxes = progressBox ? progressBox.querySelectorAll("input[type=checkbox]") : [];
    var n = 0;
    for (var i = 0; i < boxes.length; i += 1) {
      if (boxes[i].checked) {
        n += 1;
      }
    }
    if (highfive) {
      highfive.setAttribute("aria-pressed", n === 4 ? "true" : "false");
    }
  }

  function setTop(count, label) {
    var pct = Math.round((count / TOTAL) * 100);
    if (barFill) {
      barFill.style.width = pct + "%";
    }
    if (bar) {
      bar.setAttribute("aria-valuenow", String(count));
      bar.setAttribute("aria-valuetext", label);
    }
    if (barLabel) {
      barLabel.textContent = label;
    }
  }

  function showOnly(mode) {
    if (intro) {
      intro.hidden = mode !== "intro";
    }
    if (run) {
      run.hidden = mode !== "run";
    }
    if (result) {
      result.hidden = mode !== "result";
    }
  }

  function renderQuestion() {
    var item = state.deck[state.index];
    if (!item) {
      return;
    }
    state.pick = null;
    if (countLine) {
      countLine.textContent = "Question " + (state.index + 1) + " of " + TOTAL;
    }
    if (liveLine) {
      liveLine.textContent = state.index + 1 === TOTAL ? "Last one" : "";
    }
    if (examBarFill) {
      examBarFill.style.width = ((state.index + 1) / TOTAL) * 100 + "%";
    }
    if (promptLine) {
      promptLine.textContent = item.prompt;
    }
    if (optionsBox) {
      optionsBox.textContent = "";
      optionsBox.classList.remove("is-locked");
      item.choices.forEach(function (choice, index) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "exam-option";
        button.textContent = choice.t;
        button.setAttribute("data-index", String(index));
        button.addEventListener("click", function () {
          onPick(index);
        });
        optionsBox.appendChild(button);
      });
    }
    if (nextButton) {
      nextButton.disabled = true;
      nextButton.textContent = state.index + 1 === TOTAL ? "See my score" : "Next question";
    }
    setTop(state.index, "Question " + (state.index + 1) + " of " + TOTAL + ".");
    if (promptLine && promptLine.focus) {
      promptLine.setAttribute("tabindex", "-1");
      promptLine.focus({ preventScroll: true });
    }
  }

  function onPick(index) {
    var item = state.deck[state.index];
    if (!item || !optionsBox) {
      return;
    }
    state.pick = index;
    optionsBox.querySelectorAll(".exam-option").forEach(function (button) {
      button.classList.toggle("is-picked", Number(button.getAttribute("data-index")) === index);
    });
    if (nextButton) {
      nextButton.disabled = false;
    }
  }

  function next() {
    var item = state.deck[state.index];
    if (!item || state.pick === null) {
      return;
    }
    var choice = item.choices[state.pick];
    state.answers.push({
      prompt: item.prompt,
      ok: !!choice.ok,
      correctText: (item.choices.filter(function (c) { return c.ok; })[0] || {}).t || "",
      explain: item.explain,
      label: item.label,
      url: item.url
    });
    if (state.index + 1 >= TOTAL) {
      finish();
      return;
    }
    state.index += 1;
    renderQuestion();
  }

  function finish() {
    var score = state.answers.filter(function (answer) {
      return answer.ok;
    }).length;
    var justPassed = score >= PASS;
    var alreadyPassed = state.passed;
    if (justPassed) {
      state.passed = true;
    }
    saveResult(score, state.passed);
    showOnly("result");
    if (justPassed) {
      showPass(score);
    } else {
      showFail(score, alreadyPassed);
    }
    setTop(TOTAL, "15 of 15 answered. Score: " + score + " / 15.");
    applyPointTicks();
    renderProgressBar();
  }

  function saveResult(score, keepPass) {
    var previous = readResult() || {};
    var best = Math.max(score, Number(previous.best || 0), Number(previous.score || 0));
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        score: score,
        best: best,
        passed: !!keepPass,
        date: new Date().toISOString()
      }));
    } catch (err) {
      /* The exam still works if this browser blocks storage. */
    }
  }

  function readResult() {
    try {
      return JSON.parse(window.localStorage.getItem(STORE) || "null");
    } catch (err) {
      return null;
    }
  }

  function confetti() {
    if (!confettiBox) {
      return;
    }
    confettiBox.textContent = "";
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    var colors = ["#ffe066", "#ff8ab4", "#35c46b", "#6fb3ff", "#c79bff", "#ffa14a"];
    for (var i = 0; i < 60; i += 1) {
      var piece = document.createElement("span");
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
      piece.style.animationDuration = (2.2 + Math.random() * 1.4).toFixed(2) + "s";
      piece.style.transform = "rotate(" + Math.floor(Math.random() * 180) + "deg)";
      confettiBox.appendChild(piece);
    }
  }

  function showPass(score) {
    if (passBox) {
      passBox.hidden = false;
    }
    if (failBox) {
      failBox.hidden = true;
    }
    if (passTitle) {
      passTitle.textContent = "🎉 PASSED! Arc 1 Cadet Habits Mastered!";
      passTitle.setAttribute("tabindex", "-1");
      passTitle.focus({ preventScroll: true });
    }
    if (passScore) {
      passScore.textContent = score + " / " + TOTAL + " correct. The pass mark is " + PASS + ".";
    }
    if (passRetakeLine) {
      passRetakeLine.hidden = false;
    }
    confetti();
  }

  function showFail(score, alreadyPassed) {
    if (passBox) {
      passBox.hidden = true;
    }
    if (failBox) {
      failBox.hidden = false;
    }
    if (failTitle) {
      failTitle.setAttribute("tabindex", "-1");
      failTitle.focus({ preventScroll: true });
    }
    if (failScore) {
      var missing = PASS - score;
      failScore.textContent = score + " / " + TOTAL + " correct. " + (alreadyPassed
        ? "You already passed this exam, so your pass is safe. This was practice."
        : missing + " more correct answer" + (missing === 1 ? "" : "s") + " gets you to " + PASS + ".");
    }
    if (missedList) {
      missedList.textContent = "";
      state.answers.forEach(function (answer) {
        if (answer.ok) {
          return;
        }
        var li = document.createElement("li");
        var q = document.createElement("p");
        q.className = "missed-q";
        q.textContent = answer.prompt;
        var a = document.createElement("p");
        a.className = "missed-a";
        a.textContent = "Right answer: " + answer.correctText + " " + answer.explain;
        var link = document.createElement("a");
        link.className = "missed-link";
        link.href = answer.url;
        link.textContent = "Review " + answer.label + " →";
        li.appendChild(q);
        li.appendChild(a);
        li.appendChild(link);
        missedList.appendChild(li);
      });
    }
    if (passRetakeLine) {
      passRetakeLine.hidden = true;
    }
  }

  function start() {
    buildDeck();
    showOnly("run");
    if (lastLine) {
      lastLine.hidden = true;
    }
    renderQuestion();
    renderProgressBar();
  }

  function retake() {
    start();
  }

  if (startButton) {
    startButton.addEventListener("click", start);
  }
  if (nextButton) {
    nextButton.addEventListener("click", next);
  }
  if (quitButton) {
    quitButton.addEventListener("click", function () {
      showOnly("intro");
      setTop(0, "Question 0 of 15.");
      if (lastLine) {
        lastLine.hidden = false;
      }
    });
  }
  if (retakeButton) {
    retakeButton.addEventListener("click", retake);
  }
  if (retakePass) {
    retakePass.addEventListener("click", retake);
  }
  if (highfive) {
    highfive.addEventListener("click", function () {
      tick("parent_check");
      highfive.setAttribute("aria-pressed", "true");
      if (highfiveNote) {
        highfiveNote.textContent = "High-five logged. The Parent Co-Pilot check is saved.";
      }
      renderProgressBar();
    });
  }
  if (progressBox) {
    progressBox.addEventListener("change", renderProgressBar);
    progressBox.addEventListener("cfso-progress-shown", renderProgressBar);
  }

  var saved = readResult();
  if (saved && saved.passed) {
    state.passed = true;
    state.answers = [];
    var bestScore = Number(saved.best || saved.score || PASS);
    showOnly("result");
    showPass(bestScore);
    setTop(TOTAL, "15 of 15 answered. Best score: " + bestScore + " / 15.");
    applyPointTicks();
  } else if (saved && lastLine) {
    var when = "";
    try {
      when = new Date(saved.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    } catch (err) {
      when = "";
    }
    lastLine.hidden = false;
    lastLine.textContent = "Last attempt: " + saved.score + " / " + TOTAL + (when ? " on " + when : "") + ". A retake reshuffles the choices.";
  }
  renderProgressBar();
})();
