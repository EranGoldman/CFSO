---
layout: lesson
title: "Step Into the Room"
description: "Create one free virtual machine, log in with the key, and turn off password login only after a second key login works."
summary: "Log in to one free VM with the SSH key and turn password login off."
date: 2026-12-09
arc: 4
number: 5
part: "2 of 2"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Log in with the key, turn off password login, and log in a second time. The provider web console login goes in the envelope before password login is turned off."
order: 405
last_checked: "2026-12-09"
---

You step into the room with a key, and you keep a side door for a parent.

{% include goal.html text="By the end, a second window has logged in with the key, password login is off or the paper says it stays on, and a parent can still open the provider console." %}

{% include analogy.html text="A virtual machine is a computer made of software inside the provider's machine. The web console is a side door a parent keeps." %}

{% include before.html text="A Key That Is Not a Password is done. The budget alert exists. The instance list is empty. A paid computer is only if the free door failed and a parent has read a real price on the provider page." %}

{% include parentbox.html text="You create one free shape the official page named. You write the web console path in the envelope before anyone turns password login off. You delete the machine if a price appears. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Turning off password login before the key works a second time. Fix: use the provider console and turn password login back on until the key works. Undo: the console is the undo, which is why it was written down first. 2. Picking a shape that is bigger than the free page because a trial credit would pay. Fix: delete it if a parent is not ready to pay. Undo: the billing page should go quiet after the delete. 3. Upgrading Oracle to a paid plan because of an out of host capacity error. Fix: wait, or try another availability domain in the home region. Undo: the home helper is still the phone book, so no far computer today is a finished stop." %}

{% include quiz.html question="What do you test before you turn off password login?" answer="A second login with the key, in a new window, while the first window is still open." %}

{% include learnmore.html text="The cloud guest list is next." path1="/appendix/virtual-machine/" label1="Virtual machine" path2="/lessons/a4-06-cloud-guest-list/" label2="Next: The Cloud Door's Guest List" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="virtual machine" %} is a software computer in the provider's building.
2. {% include cheapest-first.html %}
3. {% include hardware-fit.html software="Pi-hole later on this far computer" ram="Pi-hole asks for 512 MB. Oracle's Always Free AMD micro shape lists 1 GB. Write the memory the console shows." disk="Pi-hole asks for 2 GB free, 4 GB recommended. Oracle counts boot disks against a 200 GB Always Free pool. Read the boot size on the create page." cpu="One small free shape. Do not add a GPU or a paid extra." %}
4. {% include cost-warning.html text="Stay on the free shape from the official page. If a price appears, a parent deletes the machine. A child does not type a card to fix an error. Google's public address can bill at the hourly USD price from the network pricing page even when the e2-micro hours are free." %}
5. A parent creates one machine. On Oracle, the shape is VM.Standard.E2.1.Micro, or another shape the console labels Always Free, in the home region. On Google Cloud, it is one e2-micro in us-west1, us-central1, or us-east1. Paste the public key into the console's own key form. Do not paste the private key.
6. If the page shows a price, or the only way forward is an upgrade, stop and delete anything that was created. The home helper remains enough.
7. Write how a parent opens the web console into the envelope. Log in with SSH from the home computer, using the key. Open a second window and log in with the key again while the first window stays open.
8. Only then may a parent turn off password login, using the switch the OpenSSH server manual calls PasswordAuthentication. If that switch is hard to find, leave password login on and write "password login still on." The key already works.
9. Checkpoint: you should now see a second window logged in with the key, and the envelope names the web console. No port 53 was opened.
10. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
