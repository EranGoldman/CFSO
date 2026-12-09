---
layout: lesson
title: "One Alert, Explained"
description: "Read one Wazuh alert, or a printed sample, and label it Ignore, Check, or Act."
summary: "Label one alert and take no blocking action."
date: 2026-12-09
arc: 5
number: 9
part: "3 of 3"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Read one alert aloud and put it in Ignore, Check, or Act. Take no blocking action. If you have no second machine, label the sample in this lesson."
order: 509
last_checked: "2026-12-09"
---

One alert. One label. No blocking.

{% include goal.html text="By the end, one alert has the label Ignore, Check, or Act, and nobody was blocked." %}

{% include analogy.html text="A false positive is an alert that looks scary and is ordinary, like a smoke alarm that hates toast." %}

{% include before.html text="The Heavy Watch Wakes Up is done, including the stop. An agent on a second computer is optional. The sample below is a complete mission." %}

{% include parentbox.html text="You choose the label with the child. You do not turn on a response that locks an account or blocks an address. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Turning on a response that locks accounts. Fix: leave that response off. Undo: a parent uses the web console and the envelope if something was locked, and Wazuh's own docs for turning the response off. 2. Labeling the sample Act and then blocking a real device. Fix: the sample is fiction. Undo: unblock anything you changed and write Check instead. 3. Installing an agent on a Pi because a second computer is missing. Fix: use the sample. Undo: the quickstart's uninstall note is for the heavy watch, and a tiny agent is not required today." %}

{% include quiz.html question="What is a false positive?" answer="An alert that looks bad and turns out to be ordinary. Check with a parent before you call it an attack." %}

{% include learnmore.html text="The parrot in Arc 6 may suggest a label. A person still decides." path1="/appendix/false-positive/" label1="False positive" path2="/lessons/a6-01-parrot/" label2="Next: A Parrot That Reads Alerts" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="false positive" %} is a scary-looking alert about something ordinary.
2. Sample alert, fiction: the helper warns that disk space is low while a backup copy is running. A fair label is Check. A parent looks. It may be the backup from Arc 1. It is not Act by itself, and it is not a reason to block a person.
3. Read that sample aloud. Write Check on the paper. If Wazuh is installed and shows a real alert, a parent may read that one instead. The label is still Ignore, Check, or Act. Do nothing that blocks a person or a device.
4. A second computer and an agent are optional. If you do not have one, the sample is the mission. Do not put an agent on a Pi just to fill the gap. Wazuh's agent steps live on its own site, and only a parent follows them on a machine that already fits.
5. Checkpoint: you should now see one written label, and the house network works as it did when you started.
6. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
