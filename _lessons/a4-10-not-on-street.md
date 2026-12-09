---
layout: lesson
title: "Prove the Book Is Not on the Street"
description: "Read the cloud firewall with a parent and update the sanitized Git template."
summary: "Point at the firewall rule that keeps DNS off the internet."
date: 2026-12-09
arc: 4
number: 10
part: "3 of 3"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "A parent reads the firewall page with you and you both point at DNS is not allowed from the internet. Update the sanitized Git template. Do not scan anybody else's machine."
order: 410
last_checked: "2026-12-09"
---

You prove the phone book is indoors by reading the door list, not by shouting in the street.

{% include goal.html text="By the end, you and a parent have seen that public DNS is closed, and the private repo template says the same thing without real keys." %}

{% include analogy.html text="You and a parent look at the guest list together. The phone-book door is not on the street side." %}

{% include before.html text="The Phone Book Through the Tunnel is done, including its safe stop. Save the Shape, Not the Secrets taught placeholders." %}

{% include parentbox.html text="You read the firewall page. You refuse any scan of other people's computers. You keep placeholders in Git. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Using a website that scans somebody else's address. Fix: close the tab. Undo: you only read your own firewall page. If a tool was aimed at another network, a parent stops it. 2. Pasting the real tunnel address into the template. Fix: put HOME-PREFIX-HERE or TUNNEL-ADDRESS-HERE back before you save. Undo: if it was saved, edit it out. 3. Leaving port 53 in place because the phone worked. Fix: delete that public rule and test the phone on the tunnel again. Undo: with the rule gone, strangers cannot use your clerk." %}

{% include quiz.html question="How do you prove DNS is closed?" answer="By reading your own cloud firewall page with a parent. Not by scanning strangers." %}

{% include learnmore.html text="AWS gets a lab sign next, even if you never open it." path1="/lessons/a3-13-save-shape/" label1="Sanitized config lesson" path2="/lessons/a4-11-lab-sign/" label2="Next: The Six-Month Lab Sign" path3="/parents/" label3="Parent guide" %}

1. A parent opens the cloud firewall page. Together, point at the rules. Say whether port 53 is allowed from the internet. The answer you want is no.
2. If it is allowed, a parent deletes that rule. Look again. The phone, with the tunnel on, loads one page. With the tunnel off, it uses ordinary DNS.
3. Update the template in the private repository. It should say DNS listens on the tunnel only, SSH is the text door, and the WireGuard port is the one on your paper. Where a key or a real prefix would go, the file still says PRIVATE-KEY-HERE or HOME-PREFIX-HERE.
4. Checkpoint: you should now see a parent agree the firewall shows no public DNS, and the template in Git says the same thing without a real key.
5. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
