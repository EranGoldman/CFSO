(function () {
  var box = document.getElementById("cfso-progress");
  if (!box) {
    return;
  }
  var slug = box.getAttribute("data-lesson");
  var accounts = box.getAttribute("data-accounts") === "yes";
  var base = Number(box.getAttribute("data-base")) || 0;
  var extra = Number(box.getAttribute("data-extra")) || 0;
  var keyName = "cfso.progress.v1";
  var pointsLine = box.querySelector("[data-points]");
  var noteLine = box.querySelector("[data-note]");
  var boxes = box.querySelectorAll("input[type=checkbox]");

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

  function points(state) {
    var total = 0;
    if (state.done) {
      total += base;
    }
    if (state.quiz) {
      total += 5;
    }
    if (state.mission) {
      total += 5 + extra;
    }
    if (state.parent_check) {
      total += 5;
    }
    return total;
  }

  function show(state, note) {
    boxes.forEach(function (input) {
      input.checked = !!state[input.getAttribute("data-key")];
    });
    pointsLine.textContent = "This lesson: " + points(state) + " points.";
    noteLine.textContent = note;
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
      show(state, "Saved in this browser only.");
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
        show(state, "Saved in this browser only. A parent can log in to keep it.");
        return null;
      }
      return response.json();
    }).then(function (payload) {
      if (!payload) {
        return;
      }
      show(state, "Saved for " + (payload.student || "this nickname") + ". Main path: " + payload.main_points + ".");
    }).catch(function () {
      saveLocal(state);
      show(state, "Saved in this browser only.");
    });
  }

  boxes.forEach(function (input) {
    input.addEventListener("change", save);
  });

  var local = readStore()[slug] || blank();
  if (!accounts) {
    show(local, "Saved in this browser only.");
    return;
  }
  window.fetch("/progress", { credentials: "same-origin" }).then(function (response) {
    if (!response.ok) {
      show(local, "Saved in this browser only. A parent can log in to keep it.");
      return null;
    }
    usingServer = true;
    return response.json();
  }).then(function (payload) {
    if (!payload) {
      return;
    }
    var remote = (payload.lessons && payload.lessons[slug]) || blank();
    show(remote, "Saved for " + payload.student + ". Main path: " + payload.main_points + ".");
  }).catch(function () {
    show(local, "Saved in this browser only.");
  });
})();
