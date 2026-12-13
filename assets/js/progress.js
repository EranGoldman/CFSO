(function () {
  var box = document.getElementById("cfso-progress");
  if (!box) {
    return;
  }
  var slug = box.getAttribute("data-lesson");
  var accounts = box.getAttribute("data-accounts") === "yes";
  var keyName = "cfso.progress.v1";
  var pointsLine = box.querySelector("[data-points]");
  var noteLine = box.querySelector("[data-note]");
  var statusLine = box.querySelector("[data-xp-status]");
  var ring = document.getElementById("xp-ring");
  var score = document.getElementById("mission-score");
  var loginLink = box.querySelector("[data-login]");
  var boxes = box.querySelectorAll("input[type=checkbox]");
  var STEP_XP = 5;
  var kidNote = "💾 Saved on this device!";
  var parentNote =
    "💾 Saved on this device! Ask a parent to log in so your badges stay safe.";
  var lastServerNote = null;
  var lastLoggedIn = false;
  var seenComplete = false;

  /* Kid view hides the Parent Co-Pilot row. The meter must count only
     the rows the reader can see, so a kid finishes at 15 XP, not 20. */
  function isKid() {
    return document.documentElement.getAttribute("data-view") === "kid";
  }

  function activeBoxes() {
    var list = [];
    boxes.forEach(function (input) {
      if (isKid() && input.getAttribute("data-key") === "parent_check") {
        return;
      }
      list.push(input);
    });
    return list;
  }

  function xpMax() {
    return activeBoxes().length * STEP_XP;
  }

  function readStore() {
    try {
      return JSON.parse(window.localStorage.getItem(keyName) || "{}");
    } catch (err) {
      return {};
    }
  }

  function blank() {
    return { done: false, quiz: false, mission: false, parent_check: false };
  }

  function xpFor(state) {
    var total = 0;
    activeBoxes().forEach(function (input) {
      if (state[input.getAttribute("data-key")]) {
        total += STEP_XP;
      }
    });
    return total;
  }

  function statusFor(xp) {
    if (xp >= xpMax()) {
      return "🎉 Mission Complete! Badge Earned!";
    }
    if (xp >= STEP_XP) {
      return "Nice work, Cadet—keep going!";
    }
    return "Ready to earn your stars?";
  }

  function localNote() {
    return isKid() ? kidNote : parentNote;
  }

  function show(state, note, loggedIn) {
    var xp = xpFor(state);
    var max = xpMax();
    boxes.forEach(function (input) {
      input.checked = !!state[input.getAttribute("data-key")];
    });
    if (pointsLine) {
      pointsLine.textContent = xp + " / " + max;
    }
    if (statusLine) {
      statusLine.textContent = statusFor(xp);
    }
    if (ring) {
      ring.style.setProperty("--xp", String(max > 0 ? xp / max : 0));
    }
    if (score) {
      var complete = xp >= max;
      score.classList.toggle("is-complete", complete);
      if (
        complete &&
        seenComplete === false &&
        score.getAttribute("data-celebrated") !== "yes"
      ) {
        if (box.getAttribute("data-shown") === "yes") {
          score.classList.add("is-celebrate");
          score.setAttribute("data-celebrated", "yes");
        }
      }
      if (!complete) {
        score.classList.remove("is-celebrate");
        score.removeAttribute("data-celebrated");
      }
      seenComplete = complete;
    }
    if (noteLine) {
      noteLine.textContent = note || localNote();
    }
    if (loginLink) {
      loginLink.hidden = !!loggedIn || isKid();
    }
    lastServerNote = note || null;
    lastLoggedIn = !!loggedIn;
    box.setAttribute("data-shown", "yes");
    box.dispatchEvent(new CustomEvent("cfso-progress-shown"));
  }

  function current() {
    var state = blank();
    boxes.forEach(function (input) {
      state[input.getAttribute("data-key")] = input.checked;
    });
    return state;
  }

  function saveLocal(state) {
    var all = readStore();
    all[slug] = state;
    window.localStorage.setItem(keyName, JSON.stringify(all));
  }

  var usingServer = false;

  function save() {
    var state = current();
    if (!usingServer) {
      saveLocal(state);
      show(state, null, false);
      return;
    }
    window.fetch("/progress", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        "X-CFSO-Request": "progress"
      },
      body: JSON.stringify({
        lesson: slug,
        done: state.done,
        quiz: state.quiz,
        mission: state.mission,
        parent_check: state.parent_check
      })
    }).then(function (response) {
      if (!response.ok) {
        usingServer = false;
        saveLocal(state);
        show(state, null, false);
        return null;
      }
      return response.json();
    }).then(function (payload) {
      if (!payload) {
        return;
      }
      show(
        state,
        "Saved for " + (payload.student || "this nickname") + ". Your badges stay safe.",
        true
      );
    }).catch(function () {
      saveLocal(state);
      show(state, null, false);
    });
  }

  boxes.forEach(function (input) {
    input.addEventListener("change", save);
  });

  /* The switch can move between kid and parent on the same page. Re-read
     the same saved state so the denominator and the parent row agree. */
  document.addEventListener("cfso:viewchange", function () {
    show(current(), lastServerNote, lastLoggedIn);
  });

  var local = readStore()[slug] || blank();
  if (!accounts) {
    show(local, null, false);
    return;
  }
  window.fetch("/progress", { credentials: "same-origin" }).then(function (response) {
    if (!response.ok) {
      show(local, null, false);
      return null;
    }
    usingServer = true;
    return response.json();
  }).then(function (payload) {
    if (!payload) {
      return;
    }
    var remote = (payload.lessons && payload.lessons[slug]) || blank();
    show(remote, "Saved for " + payload.student + ". Your badges stay safe.", true);
  }).catch(function () {
    show(local, null, false);
  });
})();
