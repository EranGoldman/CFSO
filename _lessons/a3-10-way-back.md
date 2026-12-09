---
layout: lesson
title: "The Whole House, With a Way Back"
description: "Point the house at Pi-hole only after the old DNS is written in the envelope, and test the undo."
summary: "Switch house DNS with a written undo, or keep the one-device setup."
date: 2026-12-09
arc: 3
number: 10
part: "1 of 1"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Write the current DNS in the envelope, switch the router to the helper, load a page, then switch one device back to prove the undo. If a parent says no, leave the one-device setup running."
order: 310
last_checked: "2026-12-09"
---

The whole street can use your phone book, and you keep the old book on paper.

{% include goal.html text="By the end, the house uses Pi-hole and you have tested a way back, or the one-device setup remains because a parent said so." %}

{% include analogy.html text="A rollback is a marked trail back to camp. You test the trail before you depend on the new camp." %}

{% include before.html text="Unbound Answers Quietly is done, or its safe stop left the test device working. The envelope is on the table. A parent may say no. No is a finished lesson." %}

{% include parentbox.html text="You write the old DNS in the envelope before any save. You decide yes or no for the whole house. You test the undo on one device before you call this done. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Saving the new DNS before the old line is in the envelope. Fix: if you have not saved, write it now. Undo: if pages fail and the old line is missing, a parent uses the ISP's own help to restore the default, and does not guess a number. 2. Switching the house while someone is in a class. Fix: wait. Undo: the one-device setup can keep running. 3. Forgetting to test the undo. Fix: point one device back at the envelope's DNS and load a page. Undo: that page is the proof, and then you may point the device at the helper again." %}

{% include quiz.html question="What is a rollback?" answer="The written way back, tested once. Here it is the old DNS line in the envelope." %}

{% include learnmore.html text="A tunnel is next. It starts inside the house." path1="/appendix/rollback/" label1="Rollback" path2="/lessons/a3-11-tunnel-home/" label2="Next: A Tunnel in the House" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="rollback" %} is a tested way to undo a change.
2. A parent writes the router's current DNS in the envelope. If the page says automatic or the ISP's name, write those words. Do not copy the line into this blog.
3. If a parent says the one-device setup is enough, stop. That setup stays. The checkpoint is reached.
4. If a parent says yes, set the router DNS to the helper's private address from the paper. Menus differ. Load one page from a device you did not set by hand.
5. Prove the undo. Set that one device back to the DNS in the envelope, and load a page. You may point it at the helper again after the page loads.
6. Checkpoint: you should now see either the house loading a page through Pi-hole with the old DNS in the envelope, or the one-device setup left on purpose. Port 53 is still not forwarded.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
