/* CFSO kid / parent view.
   The saved choice lives in this browser only (cfso.view.v1).
   The inline script in the page head reads it before the first paint, and
   this file keeps the buttons, the note, and other scripts in step.
   Other scripts listen for the cfso:viewchange event or read
   document.documentElement.getAttribute("data-view"). */
(function () {
  "use strict";
  var KEY = "cfso.view.v1";
  var root = document.documentElement;

  function valid(view) {
    return view === "kid" || view === "parent";
  }

  function current() {
    var view = root.getAttribute("data-view");
    return valid(view) ? view : "kid";
  }

  function noteFor(view) {
    return view === "parent"
      ? "Parent view: parent boxes are shown."
      : "Kid view: parent boxes are hidden.";
  }

  function paint(view) {
    root.setAttribute("data-view", view);
    var buttons = document.querySelectorAll("[data-view-set]");
    for (var i = 0; i < buttons.length; i += 1) {
      var button = buttons[i];
      button.setAttribute(
        "aria-pressed",
        button.getAttribute("data-view-set") === view ? "true" : "false"
      );
    }
    var notes = document.querySelectorAll("[data-view-note]");
    for (var j = 0; j < notes.length; j += 1) {
      notes[j].textContent = noteFor(view);
    }
  }

  function save(view) {
    try {
      window.localStorage.setItem(KEY, view);
    } catch (err) {
      /* The page still works if this browser blocks storage. */
    }
  }

  function announce(view) {
    try {
      document.dispatchEvent(
        new CustomEvent("cfso:viewchange", { detail: { view: view } })
      );
    } catch (err) {
      /* Older browsers still get the new view, just without the event. */
    }
  }

  function set(view, tellEveryone) {
    if (!valid(view)) {
      return;
    }
    paint(view);
    save(view);
    if (tellEveryone) {
      announce(view);
    }
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest
      ? event.target.closest("[data-view-set]")
      : null;
    if (!button) {
      return;
    }
    set(button.getAttribute("data-view-set"), true);
  });

  window.addEventListener("storage", function (event) {
    if (event.key !== KEY || !valid(event.newValue)) {
      return;
    }
    paint(event.newValue);
    announce(event.newValue);
  });

  paint(current());

  window.CFSOView = {
    get: current,
    set: function (view) {
      set(view, true);
    },
    /* Paint a view without saving it. session-nav.js uses this when a
       parent is signed in and this browser has no saved choice yet. */
    preview: function (view) {
      if (!valid(view)) {
        return;
      }
      paint(view);
      announce(view);
    }
  };
})();
