/* Bouncer's Rulebook: an interactive firewall rule simulator.
   Everything runs in the browser. Nothing here touches a real firewall,
   a real port, or the reader's computer. */

(function () {
  "use strict";

  var root = document.getElementById("cfso-rulebook");
  if (!root || root.getAttribute("data-ready") === "yes") {
    return;
  }
  root.setAttribute("data-ready", "yes");

  var STORE_KEY = "cfso.rulebook.v1";
  var MISSION_IDS = ["web", "ftp", "wg"];

  /* The door tray. Every port here is the standard one. -------------------- */

  var RULES = {
    "22": {
      port: "22/TCP",
      name: "SSH · the admin door",
      ufw: "sudo ufw allow 22/tcp     # SSH admin door — allow this FIRST!",
      why: "SSH is your way in to run updates."
    },
    "80": {
      port: "80/TCP",
      name: "HTTP · unlocked web",
      ufw: "sudo ufw allow 80/tcp     # HTTP — redirect visitors to HTTPS",
      why: "Port 80 exists to send old links over to 443."
    },
    "443": {
      port: "443/TCP",
      name: "HTTPS · locked web",
      ufw: "sudo ufw allow 443/tcp    # HTTPS — the locked web door",
      why: "443 is the encrypted web door visitors need."
    },
    "21": {
      port: "21/TCP",
      name: "FTP · control channel",
      ufw: "sudo ufw allow 21/tcp     # FTP control — unencrypted, legacy",
      why: "Port 21 only carries control commands, not the files."
    },
    "40000-40100": {
      port: "40000–40100/TCP",
      name: "FTP passive data",
      ufw: "sudo ufw allow 40000:40100/tcp   # FTP passive data range",
      why: "Passive FTP opens a data port per transfer, so the range must be open too."
    },
    "51820udp": {
      port: "51820/UDP",
      name: "WireGuard · the tunnel",
      ufw: "sudo ufw allow 51820/udp  # WireGuard encrypted VPN tunnel",
      why: "WireGuard listens on UDP 51820 by default."
    },
    "51820tcp": {
      port: "51820/TCP",
      name: "WireGuard? Wrong style",
      ufw: "",
      why: "WireGuard is UDP only, so a TCP door on 51820 does nothing."
    },
    "3389": {
      port: "3389/TCP",
      name: "RDP · remote desktop",
      ufw: "",
      why: "Exposed Remote Desktop is one of the most attacked doors on the internet."
    },
    "all": {
      port: "ALL",
      name: "Allow every door",
      ufw: "",
      why: "Allow-all turns the guest list into a welcome mat."
    }
  };

  var TRAY = ["22", "80", "443", "21", "40000-40100", "51820udp", "51820tcp", "3389", "all"];

  var UFW_ORDER = ["22", "21", "80", "443", "40000-40100", "51820udp"];

  var state = {
    active: "web",
    rules: { web: {}, ftp: {}, wg: {} },
    passed: {},
    sticker: false
  };

  /* DOM ------------------------------------------------------------------- */

  var hudMissions = document.getElementById("hud-missions");
  var hudOpen = document.getElementById("hud-open");
  var hudSticker = document.getElementById("hud-sticker");
  var stickerLock = document.getElementById("sticker-lock");
  var stickerWin = document.getElementById("sticker-win");
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".mission-tab"));
  var panels = Array.prototype.slice.call(root.querySelectorAll(".mission-panel"));
  var mascotSrc = root.getAttribute("data-mascot") || "/assets/img/mascot.svg";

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

  /* Storage --------------------------------------------------------------- */

  function load() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) {
        return;
      }
      var saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        if (saved.passed && typeof saved.passed === "object") {
          state.passed = saved.passed;
        }
        state.sticker = saved.sticker === true;
      }
    } catch (err) {
      state.passed = {};
    }
  }

  function save() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({
        passed: state.passed,
        sticker: state.sticker
      }));
    } catch (err) {
      /* A blocked store just means no saved sticker. */
    }
  }

  /* Board helpers --------------------------------------------------------- */

  function board(id) {
    return root.querySelector('.firewall-board[data-firewall="' + id + '"]');
  }

  function enabled(id) {
    return Object.keys(state.rules[id]).filter(function (key) {
      return state.rules[id][key];
    });
  }

  function openCount() {
    return enabled(state.active).length;
  }

  function renderHud() {
    var done = MISSION_IDS.filter(function (id) { return state.passed[id]; }).length;
    if (hudMissions) {
      hudMissions.textContent = done + " / 3";
    }
    if (hudOpen) {
      hudOpen.textContent = String(openCount());
    }
    if (hudSticker) {
      hudSticker.textContent = state.sticker ? "Unlocked" : "Locked";
    }
    tabs.forEach(function (tab) {
      tab.classList.toggle("is-passed", !!state.passed[tab.getAttribute("data-mission")]);
    });
  }

  /* UFW command preview --------------------------------------------------- */

  function ufwLines(id) {
    var on = enabled(id);
    var lines = [
      "sudo ufw default deny incoming",
      "sudo ufw default allow outgoing"
    ];
    var ordered = UFW_ORDER.filter(function (key) {
      return on.indexOf(key) !== -1;
    });
    if (id !== "wg" && ordered.indexOf("22") !== 0) {
      lines.push("# ⚠️ allow SSH first, or `ufw enable` locks you out");
    }
    ordered.forEach(function (key) {
      lines.push(RULES[key].ufw);
    });
    if (!ordered.length) {
      lines.push("# … no doors open yet, so only the bouncer's default deny applies");
    }
    lines.push("sudo ufw enable");
    return lines.join("\n");
  }

  function renderUfw(id) {
    var b = board(id);
    if (!b) {
      return;
    }
    var code = b.querySelector(".ufw code");
    if (code) {
      code.textContent = ufwLines(id);
    }
  }

  /* Evaluation ------------------------------------------------------------ */

  function result(kind, head, points, tip) {
    return { kind: kind, head: head, points: points || [], tip: tip || "" };
  }

  function extras(on, allowed) {
    return on.filter(function (key) { return allowed.indexOf(key) === -1; });
  }

  function evaluateWeb(on) {
    var allowed = ["22", "80", "443"];
    if (on.indexOf("all") !== -1) {
      return result("fail", "That is a welcome mat, not a guest list.", [
        "“Allow every door” undoes the whole point. Default deny exists so a forgotten service cannot be reached."
      ], "Turn Allow all off and name only the doors a visitor actually needs.");
    }
    var extra = extras(on, allowed);
    if (extra.length) {
      return result("fail", "Too many names on the list.", extra.map(function (key) {
        return "Door " + RULES[key].port + " is not needed for a public website. " + RULES[key].why;
      }), "A public website needs three doors and no more. Close the extras and test again.");
    }
    var missing = allowed.filter(function (key) { return on.indexOf(key) === -1; });
    if (missing.length) {
      return result("fail", "A visitor is stuck outside.", missing.map(function (key) {
        return "Door " + RULES[key].port + " is still closed. " + RULES[key].why;
      }), "Every door on the list has a job. Find the missing one and test again.");
    }
    return result("pass", "Website mission passed. Three doors, nothing extra.", [
      "443/TCP lets visitors load the encrypted page with the padlock.",
      "80/TCP stays open only so old links can be redirected to 443. Every site that skips the redirect leaks the first request in plain text.",
      "22/TCP is your admin door for updates and fixes. It is also the door that lets you back in."
    ], "Arc 4 upgrade: lock 22/TCP with SSH keys instead of passwords, and once your VPN works, restrict 22/TCP so only you can reach it.");
  }

  function evaluateFtp(on) {
    var sftpOnly = on.length === 1 && on[0] === "22";
    var legacy = on.indexOf("21") !== -1 && on.indexOf("40000-40100") !== -1;

    if (on.indexOf("all") !== -1) {
      return result("fail", "That is a welcome mat, not a guest list.", [
        "“Allow every door” defeats the firewall on every mission."
      ], "Turn Allow all off. Start from the smallest list that still moves a file.");
    }

    if (sftpOnly) {
      return result("pass", "SFTP mission passed. One encrypted door total.", [
        "SFTP rides inside SSH on 22/TCP, so no extra door is opened at all.",
        "The password, the file names, and the file contents are all encrypted on the way across.",
        "Compare that with plain FTP: 21/TCP plus a hundred data ports, with every password readable in transit."
      ], "This is the upgrade most teams made years ago. One door, encrypted, and far easier to explain to a firewall.");
    }

    if (legacy) {
      var allowed = ["21", "40000-40100"];
      if (on.indexOf("22") !== -1) {
        allowed.push("22");
      }
      var extra = extras(on, allowed);
      if (extra.length) {
        return result("fail", "FTP is set up, but something else snuck in.", extra.map(function (key) {
          return "Door " + RULES[key].port + " has no business on a file server. " + RULES[key].why;
        }), "Read your list again. File transfer needs its own doors and nothing more.");
      }
      var warnings = [
        "21/TCP carries the control commands. The actual file data travels on a separate port.",
        "40000–40100/TCP is the passive data range. Without it the login works and then the transfer stalls, which is the classic “FTP connects but never lists a file” bug.",
        "That is over 100 doors for one job. Each one needs a firewall rule, and plain FTP still sends the password as plain text."
      ];
      if (on.indexOf("22") !== -1) {
        warnings.push("22/TCP is also open, which is fine for admin — and is exactly the door SFTP would have reused.");
      }
      return result("partial", "Legacy FTP works — and that is the problem.", warnings,
        "Now try the other path: close 21/TCP and the passive range, keep 22/TCP, and test again for the SFTP answer.");
    }

    if (on.indexOf("21") !== -1) {
      return result("fail", "Login works, transfers will stall.", [
        "21/TCP only carries control commands. Passive FTP needs the data range open too, or the file list never arrives.",
        "Add 40000–40100/TCP, and notice how many doors that adds."
      ], "Or skip all of it: 22/TCP alone can do the same job as SFTP, encrypted.");
    }

    if (on.indexOf("40000-40100") !== -1) {
      return result("fail", "Data ports with no control channel.", [
        "The passive range is useless on its own: without 21/TCP nobody can log in or ask for a file.",
        "This is why FTP is fiddly and SFTP is not."
      ], "Close the range and consider the one-door SFTP answer instead.");
    }

    return result("fail", "Nothing can transfer yet.", [
      "No door for the transfer job is open.",
      "Two valid answers exist: SFTP on 22/TCP, or legacy FTP on 21/TCP plus 40000–40100/TCP."
    ], "Try 22/TCP first. Fewest doors, fully encrypted.");
  }

  function evaluateWg(on) {
    if (on.indexOf("all") !== -1) {
      return result("fail", "That is a welcome mat, not a guest list.", [
        "“Allow every door” would make the VPN pointless, because the machine behind it is already reachable."
      ], "Turn Allow all off. WireGuard needs one door.");
    }

    if (on.indexOf("51820tcp") !== -1) {
      if (on.indexOf("51820udp") !== -1) {
        return result("fail", "Almost — but pick one style.", [
          "WireGuard speaks UDP, not TCP. Opening 51820/TCP adds a door that nothing will ever answer on.",
          "Turn the TCP switch off and keep the UDP one."
        ], "One door, one style: 51820/UDP.");
      }
      return result("fail", "Almost! WireGuard is a speedy UDP tunnel, not TCP.", [
        "The port number 51820 is right, but the delivery style is wrong.",
        "Switch 51820 to UDP, and the tunnel will work."
      ], "Remember Lesson 2.4: UDP is the fast postcard. VPN tunnels use it because a late packet is worthless.");
    }

    if (on.indexOf("51820udp") === -1) {
      return result("fail", "The tunnel has no door.", [
        "WireGuard listens on UDP 51820 by default, and nothing is open on it.",
        "Everything else on the tray stays closed. That is the whole point of a VPN."
      ], "Open 51820/UDP and test again.");
    }

    var extra = extras(on, ["51820udp"]);
    if (extra.length) {
      return result("fail", "The tunnel is open, but the wall has other holes.", extra.map(function (key) {
        return "Door " + RULES[key].port + " is open too. " + RULES[key].why;
      }), "The whole benefit of a VPN is that it is the only way in. Close everything else.");
    }

    return result("pass", "WireGuard mission passed. One silent UDP door.", [
      "51820/UDP is the entire public surface of the tunnel. Nothing else faces the internet.",
      "WireGuard sends no reply at all to a packet without a valid key, so a scanner sees a machine that looks offline.",
      "Once you are inside the tunnel, you can close 22/TCP to the public internet and reach SSH through the VPN instead."
    ], "Arc 3 builds this for real. The order matters: allow 51820/UDP, then test the tunnel, then close the other doors.");
  }

  function evaluate(id, on) {
    if (id === "web") {
      return evaluateWeb(on);
    }
    if (id === "ftp") {
      return evaluateFtp(on);
    }
    return evaluateWg(on);
  }

  /* Rendering one mission ------------------------------------------------- */

  function renderBoard(id) {
    var b = board(id);
    if (!b) {
      return;
    }
    b.querySelectorAll(".rule-switch").forEach(function (button) {
      var key = button.getAttribute("data-rule");
      var on = !!state.rules[id][key];
      button.setAttribute("aria-pressed", on ? "true" : "false");
      var name = button.querySelector(".rule-name");
      if (name) {
        name.textContent = RULES[key].name;
      }
    });
    renderUfw(id);
  }

  function paintResult(id, res) {
    var b = board(id);
    if (!b) {
      return;
    }
    var box = b.querySelector(".result");
    if (!box) {
      return;
    }
    box.textContent = "";
    var card = document.createElement("div");
    card.className = "result-card is-" + (res.kind === "pass" ? "pass" : res.kind === "partial" ? "partial" : "fail");
    card.appendChild(mascotLine(res.head));

    if (res.points.length) {
      var list = document.createElement("ul");
      res.points.forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
      });
      card.appendChild(list);
    }
    if (res.tip) {
      var tip = document.createElement("p");
      tip.className = "result-tip";
      tip.textContent = "💡 " + res.tip;
      card.appendChild(tip);
    }
    box.appendChild(card);
  }

  function clearResult(id) {
    var b = board(id);
    if (!b) {
      return;
    }
    var box = b.querySelector(".result");
    if (box) {
      box.textContent = "";
    }
  }

  /* Legacy FTP earns a live warning the moment both of its doors are open. */
  function renderTwist(id) {
    if (id !== "ftp") {
      return;
    }
    var b = board(id);
    var twist = b ? b.querySelector(".ftp-twist") : null;
    if (!twist) {
      return;
    }
    twist.hidden = !(state.rules.ftp["21"] && state.rules.ftp["40000-40100"]);
  }

  function markPassed(id) {
    if (state.passed[id]) {
      return;
    }
    state.passed[id] = true;
    if (MISSION_IDS.every(function (m) { return state.passed[m]; })) {
      state.sticker = true;
    }
    save();
    renderHud();
    renderSticker();
  }

  function renderSticker() {
    if (stickerLock) {
      stickerLock.hidden = state.sticker;
    }
    if (stickerWin) {
      stickerWin.hidden = !state.sticker;
    }
  }

  /* Build the trays ------------------------------------------------------- */

  MISSION_IDS.forEach(function (id) {
    var b = board(id);
    if (!b) {
      return;
    }
    var tray = b.querySelector(".tray");
    if (!tray) {
      return;
    }
    TRAY.forEach(function (key) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "rule-switch";
      button.setAttribute("data-rule", key);
      button.setAttribute("aria-pressed", "false");
      var port = document.createElement("span");
      port.className = "rule-port";
      port.textContent = RULES[key].port;
      var name = document.createElement("span");
      name.className = "rule-name";
      name.textContent = RULES[key].name;
      button.appendChild(port);
      button.appendChild(name);
      button.setAttribute("aria-label", "Door " + RULES[key].port + ", " + RULES[key].name);

      button.addEventListener("click", function () {
        state.rules[id][key] = !state.rules[id][key];
        button.setAttribute("aria-pressed", state.rules[id][key] ? "true" : "false");
        clearResult(id);
        renderUfw(id);
        renderTwist(id);
        renderHud();
      });

      tray.appendChild(button);
    });

    var test = b.querySelector(".test-rules");
    if (test) {
      test.addEventListener("click", function () {
        var res = evaluate(id, enabled(id));
        paintResult(id, res);
        /* Legacy FTP counts as completing the mission, but it is marked as a
           warning on purpose: both valid FTP answers finish, only one is good. */
        if (res.kind === "pass" || res.kind === "partial") {
          markPassed(id);
        }
        renderHud();
      });
    }

    var clear = b.querySelector(".clear-rules");
    if (clear) {
      clear.addEventListener("click", function () {
        state.rules[id] = {};
        renderBoard(id);
        clearResult(id);
        renderTwist(id);
        renderHud();
      });
    }
  });

  /* Mission tabs ---------------------------------------------------------- */

  function selectMission(id, moveFocus) {
    state.active = id;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-mission") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && moveFocus) {
        tab.focus();
      }
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== "mission-" + id;
    });
    renderHud();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectMission(tab.getAttribute("data-mission"), false);
    });
    tab.addEventListener("keydown", function (event) {
      var step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1
          : 0;
      if (!step) {
        return;
      }
      event.preventDefault();
      var next = tabs[(index + step + tabs.length) % tabs.length];
      selectMission(next.getAttribute("data-mission"), true);
    });
  });

  /* Reset ----------------------------------------------------------------- */

  /* Two-step reset: one click arms it, a second click inside four seconds
     really clears it, so a stray tap cannot erase a hard-earned sticker. */
  var resetButton = document.getElementById("lab-reset");
  var resetHint = document.getElementById("lab-reset-hint");
  var resetTimer = 0;
  var resetArmed = false;

  function disarmReset() {
    resetArmed = false;
    window.clearTimeout(resetTimer);
    if (resetButton) {
      resetButton.textContent = "🔁 Clear this lab and start fresh";
    }
    if (resetHint) {
      resetHint.hidden = true;
    }
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      if (!resetArmed) {
        resetArmed = true;
        resetButton.textContent = "⚠️ Click again to erase the lab";
        if (resetHint) {
          resetHint.hidden = false;
        }
        resetTimer = window.setTimeout(disarmReset, 4000);
        return;
      }
      disarmReset();
      state.rules = { web: {}, ftp: {}, wg: {} };
      state.passed = {};
      state.sticker = false;
      save();
      MISSION_IDS.forEach(function (id) {
        renderBoard(id);
        clearResult(id);
        renderTwist(id);
      });
      renderHud();
      renderSticker();
      selectMission("web", false);
    });
  }

  /* Boot ------------------------------------------------------------------ */

  load();
  MISSION_IDS.forEach(function (id) { renderBoard(id); });
  renderHud();
  renderSticker();
  selectMission("web", false);
})();
