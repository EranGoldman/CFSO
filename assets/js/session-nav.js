/* The static pages cannot see the Flask session while Jekyll builds them.
   This file asks /session after load and keeps the header honest:
   a signed-in parent sees Account instead of Parent log in, and a child
   can pick which nickname is using the site right now.
   The request carries the session cookie, returns no-store JSON, and is
   the only call this file makes on a logged-out page. */
(function () {
  "use strict";
  var root = document.documentElement;

  function pick(selector) {
    return document.querySelector(selector);
  }

  /* A parent who just logged in and never touched the switch should see
     parent content. Preview paints without saving, so the kid-first
     default returns on the next visit unless someone chose a view. */
  function previewParentWhenUnchosen() {
    var saved = null;
    try {
      saved = window.localStorage.getItem("cfso.view.v1");
    } catch (err) {
      return;
    }
    if (saved) {
      return;
    }
    if (window.CFSOView && window.CFSOView.preview) {
      window.CFSOView.preview("parent");
    }
  }

  function switchNickname(data, select) {
    var body = new FormData();
    body.append("student_id", select.value);
    body.append("csrf_token", data.csrf || "");
    select.disabled = true;
    window
      .fetch("/students/select", {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CFSO-Request": "select" },
        body: body
      })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("switch failed");
        }
        return response.json();
      })
      .then(function () {
        window.location.reload();
      })
      .catch(function () {
        /* A dead session lands on the account page, which asks for a login. */
        window.location.href = "/account";
      });
  }

  function fillPicker(data) {
    var wrap = pick("[data-session-kid]");
    var select = pick("[data-student-select]");
    if (!wrap || !select) {
      return;
    }
    if (!data.students || data.students.length === 0) {
      return;
    }
    while (select.options.length) {
      select.remove(0);
    }
    if (!data.student_id) {
      var prompt = document.createElement("option");
      prompt.value = "";
      prompt.textContent = "Pick a nickname";
      prompt.selected = true;
      prompt.disabled = true;
      select.appendChild(prompt);
    }
    data.students.forEach(function (student) {
      var option = document.createElement("option");
      option.value = student.id;
      option.textContent = student.nickname;
      option.selected = student.id === data.student_id;
      select.appendChild(option);
    });
    select.addEventListener("change", function () {
      if (!select.value) {
        return;
      }
      switchNickname(data, select);
    });
    wrap.hidden = false;
  }

  function paint(data) {
    var login = pick("[data-session-login]");
    var account = pick("[data-session-account]");
    var name = pick("[data-session-student]");
    if (login) {
      login.hidden = true;
    }
    if (account) {
      account.hidden = false;
    }
    if (name) {
      name.textContent = data.student ? " · " + data.student : "";
    }
    root.setAttribute("data-session", "in");
    previewParentWhenUnchosen();
    fillPicker(data);
  }

  window
    .fetch("/session", {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    })
    .then(function (response) {
      return response.ok ? response.json() : null;
    })
    .then(function (data) {
      if (data && data.logged_in) {
        paint(data);
      }
    })
    .catch(function () {
      /* The static page stays exactly as built if the app is unreachable. */
    });
})();
