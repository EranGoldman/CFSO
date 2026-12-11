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
  var xpMax = 20;
  var deviceNote = "💾 Saved on this device! Ask a parent to log in so your badges stay safe.";
  var seenComplete = false;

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
    if (state.done) {
      total += 5;
    }
    if (state.quiz) {
      total += 5;
    }
    if (state.mission) {
      total += 5;
    }
    if (state.parent_check) {
      total += 5;
    }
    return total;
  }

  function statusFor(xp) {
    if (xp >= xpMax) {
      return "🎉 Mission Complete! Badge Earned!";
    }
    if (xp >= 5) {
      return "Nice work, Cadet—keep going!";
    }
    return "Ready to earn your stars?";
  }

  function show(state, note, loggedIn) {
    var xp = xpFor(state);
    boxes.forEach(function (input) {
      input.checked = !!state[input.getAttribute("data-key")];
    });
    if (pointsLine) {
      pointsLine.textContent = xp + " / " + xpMax;
    }
    if (statusLine) {
      statusLine.textContent = statusFor(xp);
    }
    if (ring) {
      ring.style.setProperty("--xp", String(xp / xpMax));
    }
    if (score) {
      var complete = xp >= xpMax;
      score.classList.toggle("is-complete", complete);
      if (complete && seenComplete === false && score.getAttribute("data-celebrated") !== "yes") {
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
      noteLine.textContent = note;
    }
    if (loginLink) {
      loginLink.hidden = !!loggedIn;
    }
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
      show(state, deviceNote, false);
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
        show(state, deviceNote, false);
        return null;
      }
      return response.json();
    }).then(function (payload) {
      if (!payload) {
        return;
      }
      show(state, "Saved for " + (payload.student || "this nickname") + ". Your badges stay safe.", true);
    }).catch(function () {
      saveLocal(state);
      show(state, deviceNote, false);
    });
  }

  boxes.forEach(function (input) {
    input.addEventListener("change", save);
  });

  var local = readStore()[slug] || blank();
  if (!accounts) {
    show(local, deviceNote, false);
    return;
  }
  window.fetch("/progress", { credentials: "same-origin" }).then(function (response) {
    if (!response.ok) {
      show(local, deviceNote, false);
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
    show(local, deviceNote, false);
  });
})();
