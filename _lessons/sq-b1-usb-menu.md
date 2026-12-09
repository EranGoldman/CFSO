---
layout: lesson
title: "The USB Menu"
description: "A parent builds a Ventoy stick and copies one Linux disk image. You read the device name aloud."
summary: "Make a Ventoy USB menu without touching the family's main disk."
date: 2026-12-09
arc: 0
number: 2
part: "1 of 2"
rank: "Officer"
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "A parent builds a Ventoy stick and copies one Linux disk image. You read the device name and size aloud before the erase. Stop before reboot if this is the only family PC."
order: 902
last_checked: "2026-12-09"
side_quest: true
---

The stick becomes a menu. The family's main disk stays out of the menu.

{% include goal.html text="By the end, a USB stick holds a Ventoy menu and one Linux image, or you stopped before erasing the wrong disk." %}

{% include analogy.html text="Ventoy turns a USB stick into a menu of installer discs. A disk image is one disc stored as a file." %}

{% include before.html text="Does This Computer Fit and Three Copies are done. A USB stick you may erase, 8 GB or larger. A new stick costs money. VERIFY the price. Unplug extra disks." %}

{% include parentbox.html text="You download Ventoy and the Linux image from each project's own site. You read the device name and size. The child does not click the last button. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="Selecting the family's main disk in Ventoy's device list. Fix: stop if the size is the big disk. Undo: a wrong choice can erase files. Restore from the Arc 1 spare if that happens, and do not continue the install." %}

{% include quiz.html question="What do you read aloud before the erase?" answer="The device name and the size. They must match the USB stick, not the computer's main disk." %}

{% include learnmore.html text="Booting that stick is part 2." path1="/appendix/ventoy/" label1="Ventoy" path2="/appendix/disk-image/" label2="Disk image" path3="/lessons/sq-b2-boot-old/" label3="Next: Boot the Old Computer" %}

1. {% include term.html t="Ventoy" %} is the tool that builds the menu. A {% include term.html t="disk image" %} is the Linux file a parent copies onto the stick after Ventoy prepares it.
2. A parent finds Ventoy's official site and one Linux project's own download page. No random mirror.
3. Close other programs. In Ventoy's device list, match the name and size to the USB stick. Say them aloud.
4. A parent prepares that stick. This erases the stick. Then a parent copies the Linux image onto it like any other file, the way Ventoy's own page describes. VERIFY that page.
5. If this computer is the only family PC, do not reboot yet. Checkpoint: the stick is prepared, or you stopped because the device list was unclear.

{% include progress.html %}
