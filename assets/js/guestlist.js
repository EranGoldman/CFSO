/* Arc 2 · Lesson 6: The Door With a Guest List.
   The bar, step cards and quick check come from arc2-core.js.
   This file only adds the OS tab guide inside step 1. */

(function () {
  "use strict";

  var root = document.getElementById("cfso-guestlist");
  if (!root || !window.CFSOArc2) {
    return;
  }

  /* OS tabs --------------------------------------------------------------- */

  var tabs = Array.prototype.slice.call(root.querySelectorAll(".os-tab"));
  var panels = Array.prototype.slice.call(root.querySelectorAll(".os-panel"));

  function selectOs(name, moveFocus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-os") === name;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && moveFocus) {
        tab.focus();
      }
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== "os-panel-" + name;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectOs(tab.getAttribute("data-os"), false);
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
      selectOs(next.getAttribute("data-os"), true);
    });
  });

  if (tabs.length) {
    selectOs(tabs[0].getAttribute("data-os"), false);
  }

  /* Steps and quick check ------------------------------------------------- */

  window.CFSOArc2.initLesson({
    rootId: "cfso-guestlist",
    storeKey: "cfso.guestlist.v1",
    steps: ["find", "on", "load", "stop"],
    questions: [
      {
        prompt: "What is a firewall rule?",
        choices: [
          "A password that only the bouncer knows.",
          "One line on the bouncer's guest list saying which IP, port and protocol is allowed in or blocked.",
          "A list of every website your family has ever visited.",
          "A button that turns the Wi-Fi off.",
        ],
        answer: 1,
        yes: "Yes! One line: who may knock, and on which door. Ports live on Layer 4 and addresses on Layer 3.",
        hint: "Try again. Think of one name on a guest list, plus the door that name is allowed to use."
      },
      {
        prompt: "Why can you still load websites when Default Deny Inbound blocks strangers?",
        choices: [
          "Because websites are always allowed, no matter what.",
          "Because the firewall only checks ports above 1024.",
          "Because a stateful firewall remembers replies to requests YOU sent out, and lets those back in.",
          "Because the browser has a secret bypass key.",
        ],
        answer: 2,
        yes: "Yes! You knocked first, so the bouncer wrote your invite down. A stranger's random knock has no invite.",
        hint: "Try again. Something in the firewall remembers who started the conversation."
      },
      {
        prompt: "Why do security pros love open-source firewalls like UFW, OPNsense and OpenWrt?",
        choices: [
          "They are always faster than paid firewalls.",
          "Anyone can inspect the public code for bugs or hidden backdoors, and they stay free and community-audited.",
          "They never need any rules at all.",
          "They hide the firewall so attackers cannot find it.",
        ],
        answer: 1,
        yes: "Yes! Public blueprints mean lots of eyes on the code. A secret back door is hard to hide in a house with no curtains.",
        hint: "Try again. Think about who is allowed to read the blueprints, and what that does to a hidden back door."
      }
    ]
  });
})();
