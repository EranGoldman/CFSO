---
layout: lesson
title: "Knock From Outside"
description: "Forward only the WireGuard port and try a connection from mobile data. CGNAT is a successful stop."
summary: "Try WireGuard from mobile data, or write CGNAT and keep the home tunnel."
date: 2026-12-09
arc: 3
number: 12
part: "2 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Forward only the WireGuard port and connect from mobile data. If CGNAT blocks it, write CGNAT and leave the home tunnel working. Do not forward port 53."
order: 312
last_checked: "2026-12-09"
---

You try one knock from outside. A shared front door is an answer, not a failure.

{% include goal.html text="By the end, the phone connects from mobile data, or the paper says the front door is shared and the home tunnel still works." %}

{% include analogy.html text="CGNAT is one shared front door for many houses at the ISP. A visitor on the internet cannot knock straight on your house. A port forward lets one knock through, when the front door is actually yours." %}

{% include before.html text="A Tunnel in the House works on Wi-Fi. The phone can use mobile data. The listen port is the one written on your paper. The quick start's example is 51820, and only if you used that example." %}

{% include parentbox.html text="You add one forward for WireGuard only. You choose UDP if the router asks. You refuse a forward for port 53. You do not copy the public address into the blog. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Forwarding port 53 because the tunnel was confusing. Fix: delete that forward immediately. Undo: the forward list is the undo. DNS stays inside the house. 2. Forwarding every port to make the test easier. Fix: delete every forward you added except the one WireGuard listen port, or delete that too and keep the home tunnel. Undo: the home tunnel does not need a forward. 3. Writing the public address in the repository. Fix: remove it. Undo: the paper sketch can say CGNAT without the number." %}

{% include quiz.html question="What do you do if the outside connection fails and the ISP shares the front door?" answer="Write CGNAT on the sketch. Keep the tunnel working at home. The cloud arc is the later door." %}

{% include learnmore.html text="Saving the shape, not the secrets, finishes the arc." path1="/appendix/port-forward/" label1="Port forward" path2="/appendix/cgnat/" label2="CGNAT" path3="/lessons/a3-13-save-shape/" label3="Next: Save the Shape, Not the Secrets" %}

1. A {% include term.html t="port forward" %} lets an outside knock reach one device inside. This lesson forwards the WireGuard door only.
2. {% include term.html t="CGNAT" %} means the ISP's shared front door. A parent reads the ISP's own page if you need their wording.
3. A parent adds one forward to the helper for the listen port on your paper. WireGuard's quick start, checked 2026-12-09, uses 51820 as its example. WireGuard's protocol page says the tunnel uses UDP. If the router asks TCP or UDP, choose UDP. Do not add 53.
4. Turn the phone's Wi-Fi off so it uses mobile data. Try the tunnel. Load one page if it connects.
5. If it does not connect, a parent looks at the router's internet address without copying it down. If the first number is 100 and the second number is from 64 to 127, that is the shared range named in the public specification checked 2026-12-09. An address that starts with 10., 192.168., or 172.16 is also not your own front door. Write "CGNAT" or "shared front door" on the sketch. Leave the number on the router page.
6. Turn Wi-Fi back on. The home tunnel should still load a page.
7. Checkpoint: you should now see either a page loaded on mobile data, or the shared-door note plus a page loaded at home. Port 53 is not forwarded.
8. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
