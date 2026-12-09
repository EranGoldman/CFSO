---
layout: lesson
title: "The Cloud Door's Guest List"
description: "Leave SSH as the only open cloud door. Keep the provider web console working."
summary: "Close extra cloud doors and keep a parent's web console."
date: 2026-12-09
arc: 4
number: 6
part: "1 of 1"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Leave SSH as the only open door, limited the way the provider allows. Confirm a parent can still open the web console."
order: 406
last_checked: "2026-12-09"
---

The far door gets a guest list before you move the phone book there.

{% include goal.html text="By the end, the cloud firewall allows SSH and blocks other public doors, and the web console still opens." %}

{% include analogy.html text="A cloud firewall is the same guest list you met at home, hung on the far building's door." %}

{% include before.html text="Step Into the Room is done. The computer firewall lesson from Arc 2 is the same idea. Do not type a real address into this blog." %}

{% include parentbox.html text="You edit the cloud firewall. You test the web console before you close the laptop. You do not add a public rule for port 53, port 80, or port 443. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Allowing every address on every port because the form was confusing. Fix: set the list back to the SSH rule only. Undo: the web console still works if you kept it. If SSH dies, the console is how a parent fixes the list. 2. Typing the home address into this blog so you can remember the rule. Fix: close the editor. Undo: the provider page can keep the rule without this site storing the number. 3. Opening the DNS door early. Fix: delete that rule before you leave the page. Undo: the home helper is still the phone book." %}

{% include quiz.html question="What is the cloud firewall?" answer="The guest list on the rented room. SSH may knock. Random doors may not." %}

{% include learnmore.html text="A bouncer for guessing passwords is next. You will not lock yourself out on purpose." path1="/appendix/cloud-firewall/" label1="Cloud firewall" path2="/lessons/a4-07-bouncer/" label2="Next: The Bouncer" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="cloud firewall" %} is the provider's guest list for the virtual machine.
2. A parent opens that list in the provider console. Remove rules you do not need. Leave the SSH rule the provider already made for this machine. The port on that rule must match the SSH login that just worked.
3. Do not add port 53. Do not add a public web door. The admin pages stay for a later lesson, through the tunnel, or they wait.
4. If the form can limit SSH with a button for the current address, a parent may use that button. Do not copy the address into this blog or the repository.
5. Open the web console once. Then SSH once more from home. If SSH fails, a parent uses the console to put the SSH rule back.
6. Checkpoint: you should now see SSH working, no public DNS rule, and the web console still opening for a parent.
7. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
