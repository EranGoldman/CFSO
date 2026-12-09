---
layout: lesson
title: "One Phone Tries the Filter"
description: "Point one test device at the helper for DNS and find that lookup in the log."
summary: "Send one device's DNS to Pi-hole and find the lookup."
date: 2026-12-09
arc: 3
number: 8
part: "2 of 3"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Point one test device at the helper's DNS. Load one ordinary site and find that lookup in the Pi-hole log. Other devices still use the router."
order: 308
last_checked: "2026-12-09"
---

One phone tries the new phone book. Everyone else keeps the old one.

{% include goal.html text="By the end, one test device uses Pi-hole and another device still works without it." %}

{% include analogy.html text="You asked one friend to use your new phone book. The rest of the street still uses the old one." %}

{% include before.html text="Pi-hole Moves In is done. Pick a test device that is not someone's only way to join school in the next hour. A parent tells the house that this device's lookups may show on the helper." %}

{% include parentbox.html text="You change DNS on one device only. You do not open the router DNS page. You do not screenshot the lookup list into a chat. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Changing the router DNS early. Fix: if you already saved it, put back the previous DNS before you forget it. Undo: this part is not supposed to touch the router, so the next lesson writes the old line down first. 2. The test device cannot load a page. Fix: set that device's DNS back to automatic. Undo: automatic is the way back, and the other devices were never moved. 3. Photographing the lookup list. Fix: delete the photo before it is shared. Undo: a parent deletes it from any chat it already reached. The list can show the names of sites." %}

{% include quiz.html question="What is a DNS server?" answer="A computer that answers name lookups. The helper is one for a single test device today." %}

{% include learnmore.html text="Unbound is the quiet answering helper in part 3." path1="/appendix/dns-server/" label1="DNS server" path2="/lessons/a3-09-unbound/" label2="Next: Unbound Answers Quietly" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="DNS server" %} is a computer that answers lookups. Today the helper is that computer for one device.
2. On the test device, a parent searches settings for DNS. Type the helper's private address from the paper into the dotted address line. Leave a long address full of colons blank. Menus differ. Last checked 2026-12-09, the search box is the path this lesson trusts.
3. Leave every other device alone. Do not open the router's DNS page.
4. Load one ordinary public site on the test device. A parent opens the list of recent lookups on the Pi-hole page, and you find that site's name. Do not screenshot the list.
5. Load one page on a different device that you did not change.
6. Checkpoint: you should now see the test device online, its lookup on the Pi-hole page, and the other device online without Pi-hole. If the test device fails, automatic DNS on that device is the finished stop.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
