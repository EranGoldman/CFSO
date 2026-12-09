---
layout: lesson
title: "The Bouncer"
description: "Install Fail2ban and show that it is running. Do not lock the account on purpose."
summary: "Turn on Fail2ban and read its status without locking yourself out."
date: 2026-12-09
arc: 4
number: 7
part: "1 of 1"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Show Fail2ban running. Do not lock the account on purpose. The undo is the provider console."
order: 407
last_checked: "2026-12-09"
---

The bouncer is awake. You do not pick a fight with the bouncer.

{% include goal.html text="By the end, Fail2ban is running, SSH from home still works, and you did not ban yourself on purpose." %}

{% include analogy.html text="Fail2ban is a bouncer who asks someone to wait outside after too many wrong knocks. You do not test it by getting yourself thrown out." %}

{% include before.html text="The Cloud Door's Guest List is done. The web console path is in the envelope. You will use the package the system already ships." %}

{% include parentbox.html text="You install from the system packages. You do not stage a fake attack. If a ban happens by accident, you use the web console. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Typing many bad passwords to see a ban. Fix: stop. If you are banned, a parent uses the web console. Undo: the console does not use that SSH door. 2. Installing a copy from a random download. Fix: use the package named fail2ban from the system. Undo: remove the other download without running it. 3. Changing ban times from a forum before the status page even says it is running. Fix: leave the package defaults until the status is visible. Undo: the web console is still the way in." %}

{% include quiz.html question="What is a brute-force attempt?" answer="Guessing a password by trying huge numbers of them. The bouncer slows that down. A long key is still the real lock." %}

{% include learnmore.html text="The tunnel moves next, before any DNS service." path1="/appendix/fail2ban/" label1="Fail2ban" path2="/appendix/brute-force/" label2="Brute force" path3="/lessons/a4-08-move-tunnel/" label3="Next: Move the Tunnel" %}

1. {% include term.html t="Fail2ban" %} watches for repeated failures and temporarily blocks the source. The project page is [github.com/fail2ban/fail2ban](https://github.com/fail2ban/fail2ban). It says to use the package your system already ships.
2. A {% include term.html t="brute force" %} is a flood of password guesses.
3. On Debian, the package name is fail2ban. A parent installs that package with the system's own installer and starts it the way that package's instructions say. If this computer is not Debian or Ubuntu, use the package name that computer's packages list for Fail2ban. If there is no package, write "no package" and stop. Do not paste a stranger's install script.
4. A parent reads the status with the program's own status command from its manual. Running is the win. Do not generate fake failures.
5. SSH from home once more. If that login fails, stop guessing and use the web console.
6. Checkpoint: you should now see a status that says it is running, and SSH from home still works.
7. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
