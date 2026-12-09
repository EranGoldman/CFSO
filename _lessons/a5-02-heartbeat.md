---
layout: lesson
title: "The Helper's Heartbeat"
description: "Install Netdata so another home device can open it, and mobile data without the tunnel cannot."
summary: "Open Netdata from home and keep it off the public internet."
date: 2026-12-09
arc: 5
number: 2
part: "1 of 2"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Open the Netdata page from another home device. A phone on mobile data, with the tunnel off, must not reach it."
order: 502
last_checked: "2026-12-09"
---

The helper gets a heartbeat you can see from the sofa, not from the whole city.

{% include goal.html text="By the end, Netdata opens from another device on the home street, and it does not open from mobile data with the tunnel off." %}

{% include analogy.html text="A dashboard is a wall of charts. A metric is one number on that wall, such as how full the disk is." %}

{% include before.html text="The Night Watch and A Parent Holds the Keys are done. Use the old computer or the home helper. A Pi is allowed only if Netdata's resource page still describes a board like yours. A far computer is reached through the tunnel, not through a new public rule." %}

{% include parentbox.html text="You follow Netdata's own Linux page and skip Netdata Cloud. You do not forward port 19999. If the installer asks to send statistics or to connect to a cloud, you answer no. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Opening the dashboard to the whole internet so you can see it from school. Fix: remove that router forward or cloud rule. Undo: home Wi-Fi, or the tunnel, is the way back in. 2. Creating a Netdata Cloud account because the first heading offers one. Fix: close that signup. Undo: this lesson uses the page on your own helper. 3. Pasting an install line from a video. Fix: use the Linux section of Netdata's own install page. Undo: if a strange script already ran, stop and do not add a public rule." %}

{% include quiz.html question="Who is allowed to open the heartbeat page?" answer="A device at home, or a device on your tunnel. Not the open internet." %}

{% include learnmore.html text="You read one chart in part 2 and change nothing." path1="/appendix/netdata/" label1="Netdata" path2="/appendix/dashboard/" label2="Dashboard" path3="/lessons/a5-03-read-heartbeat/" label3="Next: Read the Heartbeat" %}

1. {% include term.html t="Netdata" %} draws live charts of a computer's health.
2. A {% include term.html t="metric" %} is one of those numbers. A {% include term.html t="dashboard" %} is the page of charts.
3. {% include cheapest-first.html %}
4. {% include hardware-fit.html software="Netdata" ram="About 200 MB with the default settings. The resource page, last checked 2026-12-09, also describes smaller edge setups." disk="About 4 GiB for the default metric store, from that same page." cpu="A small share of one core. A Pi is allowed only when that page still describes your board." %}
5. A parent opens [Netdata's install page](https://learn.netdata.cloud/docs/netdata-agent/installation) and chooses the direct Linux install, not the cloud signup at the top. The resource numbers are on [the resource page](https://learn.netdata.cloud/docs/netdata-agent/resource-utilization). If the helper is already too full for about 200 MB and about 4 GiB, write "too full" and stop. The paper rules from the last lesson still count.
6. If the installer asks to connect to Netdata Cloud, answer no. If it asks to send anonymous statistics, answer no. This lesson does not copy the install line, so a later change on their site is not frozen here.
7. From another device on the home street, open the helper's private address on port 19999. The install page, checked 2026-12-09, says the local dashboard is that port. Do not forward 19999 on the router or the cloud firewall. A host firewall may allow the home street. It may not allow the internet.
8. A parent turns a phone to mobile data and turns the tunnel off. The page should not load.
9. Checkpoint: you should now see the charts from home, and a failed load from mobile data with the tunnel off.
10. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
