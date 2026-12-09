---
layout: lesson
title: "The Heavy Watch Wakes Up"
description: "Install Wazuh only on a machine that passed the gate. Keep the page off the public internet."
summary: "Open the Wazuh page on the home street or through the tunnel."
date: 2026-12-09
arc: 5
number: 8
part: "2 of 3"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Open the Wazuh page on the home street or through the tunnel. It is not open to the internet. If the gate failed, explain why you stopped."
order: 508
last_checked: "2026-12-09"
---

If the door was too small, you do not squeeze. If it fit, the watch wakes in private.

{% include goal.html text="By the end, the Wazuh page opens from home or through the tunnel, or you have explained the stop and Netdata remains the watch." %}

{% include analogy.html text="A service is a program that stays running so you can ask it questions. The heavy watch is that kind of program." %}

{% include before.html text="The Heavy Watch Looks at the Door is done. If the paper says does not fit, do not install. The quickstart password belongs in the vault, not in Git." %}

{% include parentbox.html text="You follow Wazuh's official quickstart only when the paper says fits. You store the admin password in the vault. You do not forward the dashboard. You do not commit the password file. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Installing after the paper said does not fit. Fix: stop. Undo: the quickstart page has an uninstall option. Netdata remains the watch. 2. Forwarding the dashboard so you can see it from a cafe. Fix: remove the forward. Undo: home Wi-Fi or the tunnel is the way in. 3. Saving the password file into the private repository. Fix: delete it and treat that password as burned. Undo: a parent sets a new admin password from Wazuh's own docs and stores it in the vault." %}

{% include quiz.html question="What do you do when the gate said does not fit?" answer="You explain the stop. You do not install. Netdata remains the watch." %}

{% include learnmore.html text="One alert gets a label in the last part. A sample alert is enough." path1="/appendix/service/" label1="Service" path2="/lessons/a5-09-one-alert/" label2="Next: One Alert, Explained" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="service" %} stays running in the background.
2. If the paper says does not fit, reread the gate with a parent. Say which number failed: processors, memory, disk, 64-bit, or the operating system list. Stop. The mission is that sentence.
3. If it fits, a parent follows [Wazuh's quickstart](https://documentation.wazuh.com/current/quickstart.html) on that machine only. This lesson does not copy the install command. The page prints an admin password. A parent puts it in the vault. The password file the page mentions does not go in Git.
4. Open the page from a home device, or through the tunnel, using the private address the installer printed. The browser may warn that the certificate is new. The quickstart says that warning is expected. A parent may continue for this private page. Do not add a public firewall rule to silence the warning.
5. A parent turns a phone to mobile data, tunnel off. The page should not load.
6. Checkpoint: you should now see either the private page, with mobile data failing, or the spoken reason the gate stopped you.
7. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
