---
layout: lesson
title: "Is It Awake?"
description: "Add one Uptime Kuma check for the Pi-hole host. Keep it private."
summary: "See one green check for the helper. No public status page."
date: 2026-12-09
arc: 5
number: 4
part: "1 of 2"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Add one check for the Pi-hole host. See it go green. No public status page."
order: 504
last_checked: "2026-12-09"
---

One question: is the helper awake? One green light is enough.

{% include goal.html text="By the end, one check is green for a host you run, and you did not create a public link." %}

{% include analogy.html text="A monitor asks are you awake? Uptime is how long the answer stayed yes." %}

{% include before.html text="The Night Watch and Pi-hole Moves In are done. Use the project's own install page. A search ad is not that page." %}

{% include parentbox.html text="You install from the official project. You do not turn on a public page. On a far computer you do not publish port 3001 to the internet. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Installing from a lookalike website. Fix: close it. The project warns that uptimekuma.co is not their site. Undo: delete that download without opening it. 2. Sharing a public status link that shows your home host names. Fix: turn that share off in the app. Undo: delete the public link if one was created. 3. Forwarding port 3001 so a phone on mobile data can see the check. Fix: remove the forward. Undo: the home street is the way to look." %}

{% include quiz.html question="What does green mean here?" answer="The check you added got an answer. It does not mean the whole family is safe forever." %}

{% include learnmore.html text="Part 2 proves the status page stays home." path1="/appendix/uptime-kuma/" label1="Uptime Kuma" path2="/appendix/monitor/" label2="Monitor" path3="/lessons/a5-05-status-home/" label3="Next: A Status Page That Stays Home" %}

1. {% include term.html t="Uptime Kuma" %} checks whether something is awake.
2. A {% include term.html t="monitor" %} is one of those checks. {% include term.html t="uptime" %} is how long it stayed awake.
3. A parent opens the project's install page: [uptime.kuma.pet/docs/How-to-Install](https://uptime.kuma.pet/docs/How-to-Install/). Checked 2026-12-09, that page uses port 3001. Its readme says the top search result uptimekuma.co is not the official site. Close that tab if it opened.
4. If Docker is already on the helper, a parent follows the Docker section on that page. On a far computer, use the form that page shows for localhost only, and open the page through the tunnel. Do not publish 3001 to the public address. If Docker is missing, a parent may follow the non-Docker section on that same page, or write "no installer yet" and stop. Unofficial install methods on that page are not this lesson.
5. Add one check for the Pi-hole host. Use the private address on your paper. Wait until the check shows an answer. Do not create a public status link.
6. Checkpoint: you should now see one green check, or the written stop, and no public link.
7. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
