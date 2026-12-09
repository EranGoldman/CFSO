---
layout: lesson
title: "Boot the Old Computer"
description: "Boot the USB on the old computer, or stop at a Secure Boot message with the original system still starting."
summary: "Reach a Linux login on the old computer, or stop safely at Secure Boot."
date: 2026-12-09
arc: 0
number: 3
part: "2 of 2"
rank: "Officer"
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Boot the USB from the boot menu and reach a Linux login on the old computer, or stop at a Secure Boot message with the original system still booting."
order: 903
last_checked: "2026-12-09"
side_quest: true
---

You wake the old computer from the stick. A refusal from Secure Boot is an answer.

{% include goal.html text="By the end, the old computer shows a Linux login, or the original system still boots after a Secure Boot stop." %}

{% include analogy.html text="Boot is the computer waking up. Secure Boot is a bouncer that only lets signed systems start. The bouncer may refuse the USB. The old system should still wake." %}

{% include before.html text="The USB Menu is done. Use the old computer, not the disk that holds the only family photos. A parent drives every install click." %}

{% include parentbox.html text="You open the boot menu. You refuse any install onto a disk you cannot name. Leaving the try-out without installing is a fine ending. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="Installing onto the photo disk. Fix: stop at the disk picker if the names are unclear. Undo: if the wrong disk was erased, use the Arc 1 spare. Do not keep clicking." %}

{% include quiz.html question="What if Secure Boot stops the USB?" answer="Stop. A parent can read the firmware setting later. The original system should still boot. That stop is allowed." %}

{% include learnmore.html text="Linux on this old computer is the old-PC path into Arc 3." path1="/appendix/secure-boot/" label1="Secure Boot" path2="/appendix/linux/" label2="Linux" path3="/lessons/a3-02-wake-helper/" label3="Wake the Helper" %}

1. A {% include term.html t="boot" %} is the start. {% include term.html t="Linux" %} is the system on the image. {% include term.html t="Secure Boot" %} can block an unsigned USB.
2. A parent restarts and opens the boot menu. The key differs by maker. VERIFY the maker's page. Choose the USB stick, not the main disk.
3. If Linux offers a try-out, you may look at the desktop. If it offers to install, a parent stops unless this is the spare computer and the disk name is obvious.
4. If Secure Boot refuses the stick, stop. Restart without the stick and confirm the original system still boots. Write Secure Boot stopped us on the hardware paper.
5. Checkpoint: a Linux login or desktop on the spare computer, or the original system still boots after a written stop.

{% include progress.html %}
