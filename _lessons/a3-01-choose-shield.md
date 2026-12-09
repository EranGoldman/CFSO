---
layout: lesson
title: "Choose Your Shield"
description: "Pick an old computer or a Raspberry Pi the family already owns. Write the hardware numbers on paper."
summary: "Choose the helper computer and write its RAM, disk, and 64-bit answer on paper."
date: 2026-12-09
arc: 3
number: 1
part: "1 of 1"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Write the chosen machine, its RAM, disk space, and whether it is 64-bit, on paper. Stop if the only copy of family photos lives on that machine."
order: 301
last_checked: "2026-12-09"
---

You choose a helper. You do not turn a filter on yet.

{% include goal.html text="By the end, the paper names one helper the family already owns, or it says stop because that machine holds the only photos." %}

{% include analogy.html text="The helper is a shield, not the whole fort. The fort's photos stay on the backup from Arc 1." %}

{% include before.html text="Arc 2 is finished. If the helper will be an old computer, do Does This Computer Fit first. A Pi the family must buy is not 0 EUR. This arc does not open a VPS account." %}

{% include parentbox.html text="You confirm this machine is not the only copy of family files. You approve any purchase, and there is no purchase in the finished version of this lesson. No payment card. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Picking the family laptop that holds the only photos. Fix: choose another machine or stop. Undo: nothing is installed yet. 2. Buying a Pi because the page looks exciting. Fix: close the shop tab. Undo: no card was typed, so no order exists. 3. Opening a free server account to skip the hardware check. Fix: do not create the account. Undo: this arc uses a computer in the house." %}

{% include quiz.html question="Which machine do you look at first?" answer="An old computer the family already has, if it can stay at home and it is not the only copy of the files." %}

{% include learnmore.html text="The side quest shows how to read the numbers. Pi-hole's own prerequisites page is the hardware source for the next install." path1="/lessons/sq-a-hardware-fit/" label1="Does This Computer Fit?" path2="/appendix/raspberry-pi/" label2="Raspberry Pi" path3="/lessons/a3-02-wake-helper/" label3="Next: Wake the Helper" %}

1. A {% include term.html t="host" %} is a computer that will run a service for the house. In this arc that computer is the helper.
2. {% include cheapest-first.html %}
3. Stop at the first machine a parent agrees can stay at home. An old computer is first. A {% include term.html t="Raspberry Pi" %} the family already owns is second. Do not create a VPS account in this arc. If the only Pi must be bought, stop and write "price check later." This lesson does not name a shelf price.
4. {% include hardware-fit.html software="Pi-hole, for a later lesson in this arc" ram="512 MB. Pi-hole prerequisites page, last checked 2026-12-09." disk="2 GB free, 4 GB recommended, from that same page." cpu="A system on Pi-hole's supported list. Write 64-bit or 32-bit on the paper. A later night-watch arc wants 64-bit. This filter can use a listed 32-bit system." %}
5. {% include term.html t="RAM" %} is workspace. The {% include term.html t="CPU" %} is the thinking chip. {% include term.html t="disk space" %} is room for files. {% include term.html t="64-bit" %} and {% include term.html t="32-bit" %} are the two kinds of chip you write down. Read the numbers with the side quest, or from the computer's own about page. A parent reads them aloud.
6. If this machine is the only place the family photos or schoolwork live, stop. The paper says "only copy, do not use."
7. Checkpoint: you should now see the machine's name, the three numbers, and 64-bit or 32-bit on paper, or the stop sentence about the only copy.
8. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
