---
layout: lesson
title: "Pi-hole Moves In"
description: "Install Pi-hole from its own site and open the admin page from another home device. Leave the house DNS alone."
summary: "Install Pi-hole on the helper and open the admin page on the home street."
date: 2026-12-09
arc: 3
number: 7
part: "1 of 3"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Install Pi-hole and open its admin page from another device on the home street. The house DNS stays unchanged. The admin password goes in the vault."
order: 307
last_checked: "2026-12-09"
---

The library opens. The street still uses the old phone book.

{% include goal.html text="By the end, the Pi-hole admin page opens from another home device, and a phone you did not change still loads a normal site." %}

{% include analogy.html text="Pi-hole is a picky librarian for the phone book. It can refuse some names. Today you only open the library. You do not send the whole street there yet." %}

{% include before.html text="Secrets Stay Out and The Same House Number are done. The helper is a system Pi-hole supports. You will follow Pi-hole's own install page. You will not change the router DNS." %}

{% include parentbox.html text="You run the installer from Pi-hole's own site, using the choice that lets you read it first. You store the admin password in the vault. You do not forward port 53. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Pointing the whole house at Pi-hole in this part. Fix: leave the router DNS as it was. Undo: you have not changed it, so the undo is to keep not changing it. 2. Pasting the installer from a video. Fix: close the video and use Pi-hole's install page. Undo: if a strange command already ran, stop and do not continue with router changes. 3. Putting the admin password in the repository. Fix: remove it and treat it as burned. Undo: a parent sets a new admin password in Pi-hole and stores that one in the vault." %}

{% include quiz.html question="What is a blocklist?" answer="A list of names Pi-hole can refuse to look up. You can add one later. The house is not depending on it yet." %}

{% include learnmore.html text="One phone tries the filter in the next part." path1="/appendix/pi-hole/" label1="Pi-hole" path2="/appendix/blocklist/" label2="Blocklist" path3="/lessons/a3-08-one-phone/" label3="Next: One Phone Tries the Filter" %}

1. {% include term.html t="Pi-hole" %} is a DNS filter for a home network. A {% include term.html t="blocklist" %} is a list of names it can refuse. You do not have to add one today.
2. {% include hardware-fit.html software="Pi-hole" ram="512 MB. Prerequisites page, last checked 2026-12-09." disk="2 GB free, 4 GB recommended, from that same page." cpu="A supported system: Debian, Ubuntu, Raspberry Pi OS, Fedora, Alpine, Armbian, or CentOS Stream, on an architecture that page lists." %}
3. Use the helper from Choose Your Shield. Do not open a VPS account. If the paper says the machine does not fit, stop. The house DNS stays as it is.
4. A parent opens [Pi-hole's install page](https://docs.pi-hole.net/main/basic-install/). Checked 2026-12-09, that page offers a one-step pipe and also a way to download the installer and run it after you can read it. Use the download-first way. This lesson does not copy the command, so a later change on their site is not frozen here.
5. If the installer asks a question this lesson does not name, a parent picks the choice that leaves the router DNS unchanged and does not open the helper to the internet. Write the question on paper.
6. The installer shows an admin password and an address. A parent puts the password in the vault. From another device on the home street, open the address the installer printed. It should be the private address on your paper, not a public one.
7. Checkpoint: you should now see the admin page, and a phone you did not reconfigure still loads an ordinary site. Port 53 is not forwarded.
8. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
