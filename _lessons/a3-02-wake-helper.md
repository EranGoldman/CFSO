---
layout: lesson
title: "Wake the Helper"
description: "Reach a login screen on the helper. Old PCs use the Ventoy side quest. A Pi uses the official Imager."
summary: "Boot the helper to a login screen and stop before Pi-hole."
date: 2026-12-09
arc: 3
number: 2
part: "1 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Reach a login screen on the helper and stop. No Pi-hole yet. Old PCs without Linux do the Ventoy side quest first."
order: 302
last_checked: "2026-12-09"
---

The helper needs to wake up. The filter comes after a parent has the keys.

{% include goal.html text="By the end, the helper shows a login screen, or you have stopped on the side quest before any disk is overwritten." %}

{% include analogy.html text="Booting is the moment the computer wakes and looks for its operating system, like a shop opening the shutters." %}

{% include before.html text="Choose Your Shield names the machine. An old computer without Linux does Boot the Old Computer first. A Pi uses Raspberry Pi Imager from the official software page. You do not install Pi-hole in this part." %}

{% include parentbox.html text="You download Imager from the Raspberry Pi software page. You read the drive name and the size aloud before any write. The child does not confirm that write. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Writing the image onto the family's main disk. Fix: stop when the size looks like the big disk. Undo: a wrong write can erase files, which is why you stop before the confirmation. 2. Downloading an imager from a video link. Fix: close that tab and use the Raspberry Pi software page. Undo: delete the other download without opening it. 3. Installing Pi-hole because the login appeared early. Fix: leave the login screen. Undo: nothing extra was installed, so the next lesson can still make the accounts." %}

{% include quiz.html question="What is a successful end for this part?" answer="A login screen. Pi-hole is not installed yet." %}

{% include learnmore.html text="Linux and boot are practiced in the side quest and repeated here for the Pi path." path1="/lessons/sq-b2-boot-old/" label1="Boot the Old Computer" path2="/appendix/raspberry-pi-imager/" label2="Raspberry Pi Imager" path3="/lessons/a3-03-parent-keys/" label3="Next: A Parent Holds the Keys" %}

1. {% include term.html t="Linux" %} is the operating system this course uses on the old computer and on the Pi.
2. A {% include term.html t="boot" %} is the start-up. A {% include term.html t="disk image" %} is a file that holds a whole system, ready to copy onto a card or a disk.
3. Old computer: if Linux already boots from the side quest, you are done with this part. If it does not, stop and open Boot the Old Computer. Coming back later to a login screen finishes this lesson.
4. Pi: a parent opens the Raspberry Pi software page and downloads {% include term.html t="Raspberry Pi Imager" %} for the computer that has the card reader. The page checked 2026-12-09 is [raspberrypi.com/software](https://www.raspberrypi.com/software/). Put the microSD card in the reader and run Imager.
5. Before the last confirmation, a parent reads the storage name and the size aloud. The card is the small one. If the line looks like the computer's main disk, stop.
6. A parent finishes the write, puts the card in the Pi, and powers the Pi on.
7. Checkpoint: you should now see a login screen or a first-boot prompt. You do not create the lasting accounts until the next lesson. Pi-hole is not installed.
8. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
