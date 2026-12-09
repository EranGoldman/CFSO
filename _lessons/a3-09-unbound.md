---
layout: lesson
title: "Unbound Answers Quietly"
description: "Pi-hole asks Unbound on the helper. Port 53 stays closed to the internet."
summary: "Let Unbound answer for Pi-hole, still for the test device only."
date: 2026-12-09
arc: 3
number: 9
part: "3 of 3"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Pi-hole asks Unbound on the helper. The test device still loads a page. Port 53 is not forwarded."
order: 309
last_checked: "2026-12-09"
---

The clerk works in the back room. The front door to the street stays shut.

{% include goal.html text="By the end, the test device loads a page through Pi-hole and Unbound, or the test failed and the device is back on a working phone book. Port 53 is not forwarded." %}

{% include analogy.html text="Unbound is your own clerk in the back room. Pi-hole asks the clerk instead of shouting the question down the street." %}

{% include before.html text="One Phone Tries the Filter is done. A parent opens Pi-hole's own Unbound guide and does its root-server test before any install. The router DNS is still unchanged." %}

{% include parentbox.html text="You follow the official guide. You stop when that guide says the test failed. You check the router has no forward for port 53. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Opening port 53 to the internet so a friend can use your filter. Fix: delete that forward. Undo: the router's forward list is where a parent removes it. An open phone book on the internet is not a favour. 2. Continuing after the root-server test fails. Fix: stop, as the guide asks. Undo: set the test device back to automatic if its pages broke. 3. Copying an old config from a forum. Fix: use the config on Pi-hole's current guide only. Undo: if pages fail, the test device returns to automatic and Pi-hole can use its previous upstream again from Pi-hole's own DNS settings." %}

{% include quiz.html question="Who is allowed to ask your resolver?" answer="Your house, and later a tunnel you built. Not the whole internet." %}

{% include learnmore.html text="The whole house is optional and has a way back." path1="/appendix/unbound/" label1="Unbound" path2="/appendix/resolver/" label2="Resolver" path3="/lessons/a3-10-way-back/" label3="Next: The Whole House, With a Way Back" %}

1. {% include term.html t="Unbound" %} is a resolver you run yourself. A {% include term.html t="resolver" %} looks up names for you.
2. A parent opens [Pi-hole's Unbound guide](https://docs.pi-hole.net/guides/dns/unbound/). Checked 2026-12-09, it says to test that the helper can reach a root server before you install. Do that test section first. If the guide says the test failed, write "phone book is intercepted" and stop. Do not install Unbound today.
3. If the test passes, a parent follows that same guide. This lesson does not paste the config. The guide's finished Pi-hole setting is a custom DNS of 127.0.0.1#5335, with the other upstream servers unticked, then Save. That address is the helper talking to itself, not the street.
4. The test device loads one page. If it fails, or the 30 minutes run out, a parent sets that device's DNS back to automatic. The router DNS stays as it was. That is a finished stop.
5. A parent looks at the router's forward list and confirms port 53 is not there. Do not add a forward.
6. Checkpoint: you should now see a working test device, and port 53 still closed. Either Unbound is the clerk, or the paper says the test stopped you.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
