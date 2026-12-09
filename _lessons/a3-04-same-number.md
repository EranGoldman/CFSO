---
layout: lesson
title: "The Same House Number"
description: "Give the helper a DHCP reservation so its private address stays put."
summary: "Reserve one private address for the helper, or stop if the router cannot."
date: 2026-12-09
arc: 3
number: 4
part: "1 of 1"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Make a DHCP reservation so the helper keeps one private address. Reboot once and read the same address. If the router cannot reserve, stop while DHCP still works."
order: 304
last_checked: "2026-12-09"
---

The filter is easier to find if the helper does not change house numbers every Tuesday.

{% include goal.html text="By the end, the helper shows the same private address after a reboot, or the paper says the router cannot reserve one and the helper is still online." %}

{% include analogy.html text="A DHCP reservation is a note on the doorman's desk: this guest always gets the same room." %}

{% include before.html text="The Doorman's List and A Parent Holds the Keys are done. A parent opens the router from the sticker or the internet company's own app. The address you write stays on paper." %}

{% include parentbox.html text="You change the reservation, or you stop when the page is missing. You do not type a made-up address. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Typing a random address that collides with the router. Fix: set the helper back to automatic. Undo: delete the new reservation if one was saved, so the doorman lends numbers again. 2. Copying the address into this blog. Fix: close the editor. Undo: the paper is the only copy that should exist. 3. Reserving an address for every phone in the house. Fix: leave the other devices alone. Undo: delete any extra reservation you added today." %}

{% include quiz.html question="What is a static address in this lesson?" answer="A house number that stays put. You get it with a reservation when the router allows it. Pi-hole's prerequisites page says a reservation is enough." %}

{% include learnmore.html text="The private notebook comes before Pi-hole, so secrets have a place to stay out of." path1="/appendix/dhcp-reservation/" label1="DHCP reservation" path2="/appendix/static-address/" label2="Static address" path3="/lessons/a3-05-private-notebook/" label3="Next: A Private Notebook" %}

1. A {% include term.html t="static address" %} stays put. A {% include term.html t="DHCP reservation" %} is how this course asks the router to keep handing the helper the same number. Pi-hole's prerequisites page, checked 2026-12-09, says a reservation is enough.
2. On the helper, a parent reads the current private address the same way House Numbers did. Write it on paper. It often starts with 192.168., with 10., or with 172.16.
3. A parent opens the router and looks for a reservation, or for words like always use this address, on the DHCP or LAN page. Menus differ. This lesson does not name a brand's clicks.
4. If the page exists, reserve the helper's current address. Restart the helper. Read the address again. It should match the paper.
5. If the page does not exist, write "router cannot reserve" and stop. Leave the helper on automatic. Do not invent an address.
6. Checkpoint: you should now see the same number after a reboot, or the note that the router cannot reserve, and the helper still loads a page.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
