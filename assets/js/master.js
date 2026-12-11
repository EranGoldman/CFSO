(function () {
  var root = document.getElementById("cfso-master");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE = "cfso.master.v1";
  var TOTAL = 18;
  var PILLARS = { keys: 6, messages: 4, cleanup: 8 };
  var state = { items: {} };
  var mascotSrc = root.getAttribute("data-mascot") || "";
  var bar = document.getElementById("mission-progress");
  var barFill = document.getElementById("mission-progress-fill");
  var barLabel = document.getElementById("mission-progress-label");
  var readyLine = document.getElementById("ready-line");
  var readyFill = document.getElementById("ready-fill");
  var readyNote = document.getElementById("ready-note");
  var readyCard = root.querySelector(".ready-card");
  var examCta = root.querySelector(".exam-cta");
  var examNote = document.getElementById("exam-cta-note");
  var progressBox = document.getElementById("cfso-progress");
  var printButton = document.getElementById("print-master");
  var printReady = document.getElementById("print-ready-count");
  var inputs = root.querySelectorAll("input[data-audit]");

  function persist() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({ items: state.items }));
    } catch (err) {
      /* The page still works if this browser blocks storage. */
    }
  }

  function count() {
    var n = 0;
    inputs.forEach(function (input) {
      if (state.items[input.getAttribute("data-audit")]) {
        n += 1;
      }
    });
    return n;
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

  function render() {
    var done = count();

    inputs.forEach(function (input) {
      var slug = input.getAttribute("data-audit");
      var on = !!state.items[slug];
      input.checked = on;
      var item = root.querySelector('[data-audit-item="' + slug + '"]');
      if (item) {
        item.classList.toggle("is-ready", on);
      }
      var printRow = root.querySelector('[data-print="' + slug + '"]');
      if (printRow) {
        printRow.classList.toggle("is-ready", on);
      }
    });

    Object.keys(PILLARS).forEach(function (name) {
      var pillar = root.querySelector('[data-pillar="' + name + '"]');
      if (!pillar) {
        return;
      }
      var inner = pillar.querySelectorAll("input[data-audit]");
      var countHere = 0;
      inner.forEach(function (input) {
        if (state.items[input.getAttribute("data-audit")]) {
          countHere += 1;
        }
      });
      var label = pillar.querySelector('[data-pillar-count="' + name + '"]');
      if (label) {
        label.textContent = countHere + " / " + inner.length;
      }
      pillar.classList.toggle("is-done", countHere === inner.length);
    });

    if (readyLine) {
      readyLine.textContent = done + " / " + TOTAL + " Ready";
    }
    if (readyFill) {
      readyFill.style.width = (done / TOTAL) * 100 + "%";
    }
    if (bar) {
      bar.setAttribute("aria-valuenow", String(done));
      bar.setAttribute("aria-valuetext", done + " of " + TOTAL + " habits ready.");
    }
    if (barFill) {
      barFill.style.width = (done / TOTAL) * 100 + "%";
    }
    if (barLabel) {
      barLabel.textContent = done + " of " + TOTAL + " habits ready.";
    }
    if (readyCard) {
      readyCard.classList.toggle("is-done", done === TOTAL);
    }
    if (printReady) {
      printReady.textContent = done + " / " + TOTAL;
    }

    var left = TOTAL - done;
    if (readyNote) {
      if (left === 0) {
        readyNote.textContent = "All eighteen ready. Your fort has every gate in the Arc 1 list.";
      } else if (left <= 3) {
        readyNote.textContent = left + (left === 1 ? " habit" : " habits") + " left. So close. Pick the one you know least and review it.";
      } else {
        readyNote.textContent = "Every green check is one habit your family fort already has.";
      }
    }
    if (examCta) {
      examCta.classList.toggle("is-ready", done === TOTAL);
    }
    if (examNote) {
      examNote.textContent = done === TOTAL
        ? "All eighteen ready. The exam is next, and a retake is always allowed."
        : "Missing checks? Write them on paper, review those lessons, and come back. The exam stays open.";
    }

    if (done === TOTAL) {
      tick("quiz");
      tick("mission");
    }
  }

  inputs.forEach(function (input) {
    input.addEventListener("change", function () {
      var slug = input.getAttribute("data-audit");
      if (input.checked) {
        state.items[slug] = true;
      } else {
        delete state.items[slug];
      }
      persist();
      render();
    });
  });

  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  try {
    var data = JSON.parse(window.localStorage.getItem(STORE) || "{}");
    if (data && typeof data.items === "object" && data.items) {
      state.items = data.items;
    }
  } catch (err) {
    state.items = {};
  }

  render();
})();
