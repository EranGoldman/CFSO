/* Arc 2 · Lesson 5: The Doorman's List.
   The bar, step cards and quick check come from arc2-core.js.
   This file only adds the two-tab fake-neighbor explorer. */

(function () {
  "use strict";

  var root = document.getElementById("cfso-doorman");
  if (!root || !window.CFSOArc2) {
    return;
  }

  /* Two-tab explorer: fake doorman and lying neighbor ---------------------- */

  var tabs = Array.prototype.slice.call(root.querySelectorAll(".fake-tab"));
  var panels = Array.prototype.slice.call(root.querySelectorAll(".fake-panel"));

  function selectTab(name, moveFocus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-tab") === name;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("tabindex", on ? "0" : "-1");
      if (on && moveFocus) {
        tab.focus();
      }
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== "panel-" + name;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab.getAttribute("data-tab"), false);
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
      selectTab(next.getAttribute("data-tab"), true);
    });
  });

  if (tabs.length) {
    selectTab(tabs[0].getAttribute("data-tab"), false);
  }

  /* Steps and quick check ------------------------------------------------- */

  window.CFSOArc2.initLesson({
    rootId: "cfso-doorman",
    storeKey: "cfso.doorman.v1",
    steps: ["auto", "ids", "connect", "stop"],
    questions: [
      {
        prompt: "What does DHCP do when a phone joins your home Wi-Fi?",
        choices: [
          "It scans the street for anyone snooping on the Wi-Fi.",
          "It acts as the doorman and hands the phone a temporary IP, the router gate, and the DNS phonebook.",
          "It locks the phone to one address that can never change.",
          "It translates the phone's return address for the whole city.",
        ],
        answer: 1,
        yes: "Yes! DHCP is the doorman with Ports 67/68. It lends the number, the gate, and the phonebook, and the lease can expire.",
        hint: "Try again. Think of the doorman who hands a new arrival a house number, the gate to leave by, and the phonebook."
      },
      {
        prompt: "What is the big catch about BOTH DHCP spoofing and ARP poisoning?",
        choices: [
          "They only work on very old computers.",
          "They can reach any device anywhere on the internet.",
          "The sneaky device must already be on the same local Wi-Fi or wired street as you.",
          "They only work when the router is turned off.",
        ],
        answer: 2,
        yes: "Yes! A fake neighbor has to stand on your street. Keep strangers off the Wi-Fi, and put guests on their own street.",
        hint: "Try again. Picture where the trickster's box has to stand to be heard: next door, on your street, not across the city."
      },
      {
        prompt: "If someone tries ARP poisoning on café Wi-Fi, what protects your logins from being read?",
        choices: [
          "Turning the screen brightness down.",
          "Using the site's phone number instead of its name.",
          "Clearing the browser history after you leave.",
          "HTTPS on Port 443, plus a VPN on untrusted public Wi-Fi.",
        ],
        answer: 3,
        yes: "Yes! HTTPS keeps the envelope sealed even when the street is lying, and a VPN wraps everything. Never click past a red padlock warning.",
        hint: "Try again. Something already in the browser, plus one tool from Arc 3, keeps the contents unreadable."
      }
    ]
  });
})();
