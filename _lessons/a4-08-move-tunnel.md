---
layout: lesson
title: "Move the Tunnel"
description: "Run WireGuard on the VPS and connect a phone. DNS stays closed."
summary: "Bring the phone tunnel up to the VPS with nothing else listening."
date: 2026-12-09
arc: 4
number: 8
part: "1 of 3"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Connect the phone to the VPS tunnel. Nothing else is listening. The DNS port stays closed."
order: 408
last_checked: "2026-12-09"
---

The corridor reaches the far room. The phone book stays home for one more lesson.

{% include goal.html text="By the end, the phone connects to WireGuard on the far computer and the cloud firewall has no DNS door." %}

{% include analogy.html text="You built the same corridor as at home, with the far post office at the other end. The phone book has not moved in yet." %}

{% include before.html text="Knock From Outside and the cloud guest list are done. The home tunnel can stay as it is. This server gets its own new keys." %}

{% include parentbox.html text="You follow WireGuard's own install page for this server's system. New private keys go in the vault and the envelope. You do not open port 53. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Opening port 53 because a guide mixed the steps. Fix: delete that rule. Undo: the guest list from the last lesson is the picture of a clean door. 2. Pasting the home private key into the server to save time. Fix: delete it and make a new pair. Undo: treat the pasted key as burned, and put the new private key in the vault. 3. Adding a public web door so you can see a status page. Fix: delete it. Undo: the phone tunnel does not need a public website." %}

{% include quiz.html question="What is listening when this part ends?" answer="WireGuard, plus the SSH door you already allowed. Not a DNS server." %}

{% include learnmore.html text="The phone book moves through the tunnel in part 2." path1="/lessons/a3-11-tunnel-home/" label1="Home tunnel lesson" path2="/lessons/a4-09-book-through-tunnel/" label2="Next: The Phone Book Through the Tunnel" path3="/parents/" label3="Parent guide" %}

1. A parent installs WireGuard from [the install page](https://www.wireguard.com/install/), using the section that names this server's system. If the page does not name that system, stop and write "no package line."
2. A parent follows [the quick start](https://www.wireguard.com/quickstart/) to make a new key pair for this server and a peer for the phone. The private key goes in the vault and the envelope. It does not go in Git or in chat. The quick start's example listen port is 51820, and its protocol page describes UDP. Write the port you actually set on paper.
3. A parent adds one cloud firewall rule for that UDP port. SSH stays. Port 53 is not added.
4. Connect the phone to this server while you can watch it. Load one page through the tunnel. The phone app is still the store link from WireGuard's install page.
5. Checkpoint: you should now see the phone tunnel up, one page loaded, and the firewall page with no DNS door.
6. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
