/* Arc 2 · Lesson 4: Apartment Doors.
   The bar, the step cards, and the quick check come from arc2-core.js.
   This file only adds the four door cards. */

(function () {
  "use strict";

  var root = document.getElementById("cfso-doors");
  if (!root || !window.CFSOArc2) {
    return;
  }

  window.CFSOArc2.initLesson({
    rootId: "cfso-doors",
    storeKey: "cfso.doors.v1",
    steps: ["look", "hidden", "write", "stop"],
    questions: [
      {
        prompt: "What is port 443 for in Internet City?",
        choices: [
          "The phonebook door that turns names into numbers.",
          "The secret admin back door for far computers.",
          "The locked, encrypted web door, used by HTTPS sites.",
          "The old unlocked web door from the early days.",
        ],
        answer: 2,
        yes: "Yes! 443 is HTTPS: the padlock door, with TCP making sure every piece arrives.",
        hint: "Try again. Think of the little padlock beside a website name in the address bar."
      },
      {
        prompt: "Which layer of the 7+1 model uses ports and TCP or UDP to reach the right program?",
        choices: [
          "Layer 2: the Data Link Layer, which walks along the street.",
          "Layer 4: the Transport Layer, where the door numbers live.",
          "Layer 3: the Network Layer, which finds the building.",
          "Layer 8: the Human Factor, where the people are.",
        ],
        answer: 1,
        yes: "Yes! Layer 3 finds the building and Layer 4 picks the door.",
        hint: "Try again. It is the floor with the apartment doors on it, one floor above the addresses."
      },
      {
        prompt: "Why should you not randomly open, or port-forward, doors on your home router?",
        choices: [
          "Because the router would get too hot.",
          "Because it makes the Wi-Fi password change by itself.",
          "Because it slows down the browser.",
          "Because every open door facing Internet City lets strangers knock on devices inside your house.",
        ],
        answer: 3,
        yes: "Yes! An open door is an invitation. Strangers scan for exactly that, so closed doors stay closed.",
        hint: "Try again. Picture a door in the outside wall of the building, with the whole city able to knock."
      }
    ]
  });

  /* Tap a door to peek at what lives behind it ----------------------------- */

  var doors = root.querySelectorAll(".door-card");

  function setDoor(card, open) {
    var more = card.querySelector(".door-more");
    card.setAttribute("aria-expanded", open ? "true" : "false");
    if (more) {
      more.hidden = !open;
    }
  }

  doors.forEach(function (card) {
    var num = card.querySelector(".door-num");
    var name = card.querySelector(".door-name");
    card.setAttribute("aria-label", "Door " + (num ? num.textContent : "") + (name ? ", " + name.textContent : "") + ". Tap to peek.");
    card.addEventListener("click", function () {
      setDoor(card, card.getAttribute("aria-expanded") !== "true");
    });
  });
})();
