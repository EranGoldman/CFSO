---
layout: lesson
title: "Apartment Doors"
description: "Learn ports as doors on a house number, including a web door and a phone-book door."
summary: "Point at two doors on one house number and name TCP and UDP."
date: 2026-12-09
arc: 2
number: 4
part: "1 of 1"
rank: "Cadet"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 10
mission: "Point at your drawing of one house number with two doors and say which door is the secure web door."
order: 204
last_checked: "2026-12-09"
---

One house number can have many doors. Programs pick a door and listen.

{% include goal.html text="By the end, you can explain a port as a door and name the secure web door without opening any door." %}

{% include analogy.html text="A port is an apartment door on a house number. Different programs listen behind different doors." %}

{% include before.html text="House Numbers is done. This is a paper lesson. You will not install a scanner, and you will not knock on a stranger's computer." %}

{% include parentbox.html text="You keep the lesson on paper. If a download starts, you close it. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Downloading a scanning toy. Fix: close the page and delete the installer. Undo: a parent removes the app if it installed, then checks the firewall is still on in the next lesson. 2. Turning a door number into a router rule. Fix: do not open the router. Undo: nothing was saved. 3. Testing port 22 because the number looks important. Fix: leave it on the paper. Undo: that login is a later arc, and today there is no server to enter." %}

{% include quiz.html question="What is port 443 in the story?" answer="The secure web door. You do not open it by hand. The browser uses it when a page loads." %}

{% include learnmore.html text="The doorman hands out house numbers next." path1="/appendix/port/" label1="Port" path2="/appendix/tcp/" label2="TCP" path3="/lessons/a2-05-doorman/" label3="Next: The Doorman's List" %}

1. A {% include term.html t="port" %} is an apartment door. A {% include term.html t="packet" %} is one small wrapped piece of traffic that knocks on a door.
2. {% include term.html t="TCP" %} is like a tracked parcel. The sender checks that it arrived. {% include term.html t="UDP" %} is more like a shout. It is fast, and it does not keep asking if you heard.
3. Draw one house. Give it two doors. Label one door 443 and the other door 53. Door 443 is the secure web door. Door 53 is the phone-book door. You will use the phone book in a later lesson. You will not open either door today.
4. Two more numbers are facts for later, not buttons. Door 80 is an older web door. Door 22 is a text login you do not have yet.
5. Tell a parent which door is 443, and whether that story is a tracked parcel or a shout. Secure web pages use TCP, the tracked parcel.
6. Checkpoint: you should now see the drawing, and you did not install a tool.
7. Stuck? Go to the [Arc 2 help page](/arc-2-help/).

{% include progress.html %}
