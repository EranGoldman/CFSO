---
layout: lesson
title: "The Doorman's List"
description: "See that the computer got its address by DHCP, and write that the number can change."
summary: "Show a parent that DHCP handed this computer a house number."
date: 2026-12-09
arc: 2
number: 5
part: "1 of 1"
rank: "Cadet"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 10
mission: "Show a parent that the computer got its house number by DHCP. Write our number can change on the street sketch."
order: 205
last_checked: "2026-12-09"
---

The number on your computer was handed out. It was not carved into the wall.

{% include goal.html text="By the end, you can say DHCP hands out house numbers, and you did not type a new one." %}

{% include analogy.html text="DHCP is the doorman who hands each device a house number for a while. NAT is the post office rewriting the return address so replies from the wider internet find your house." %}

{% include before.html text="Your Street and House Numbers are done. Open the same settings page as last time. You will not log in to the router." %}

{% include parentbox.html text="You read the page. You do not set a fixed address. That job waits until a later arc. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Typing a made-up address because a video said the doorman is slow. Fix: if you already changed it during this lesson, a parent sets the device back to automatic and reconnects. Undo: the internet should return without a new address. 2. Reserving a number in the router today. Fix: cancel without saving. Undo: the doorman keeps lending numbers. 3. Writing the new number into the blog. Fix: close the editor. Undo: the paper sketch is the only copy." %}

{% include quiz.html question="Why might your private address change next week?" answer="DHCP lends numbers. When the loan ends, the doorman may hand you a different one." %}

{% include learnmore.html text="The guest list on the computer's own door is next." path1="/appendix/dhcp/" label1="DHCP" path2="/appendix/nat/" label2="NAT" path3="/lessons/a2-06-guest-list/" label3="Next: The Door With a Guest List" %}

1. {% include term.html t="DHCP" %} is the service that lends a private address to a device.
2. {% include term.html t="NAT" %} lets many devices share one public side. You do not configure it today. The word is here so the later tunnel lessons have a meaning.
3. A parent opens the same network page as House Numbers. On the Windows Properties page, look for IP assignment. On a Mac, the TCP/IP page has a Configure line. On a phone, look under the address for DHCP, Automatic, or a similar word. Last checked 2026-12-09.
4. If the page says DHCP or Automatic, write our number can change on the street sketch. If it says Manual or Static, do not change it. Write what the page says, and leave the setting alone.
5. Checkpoint: you should now see the words on the sketch, and you did not type a new address.
6. Stuck? Go to the [Arc 2 help page](/arc-2-help/).

{% include progress.html %}
