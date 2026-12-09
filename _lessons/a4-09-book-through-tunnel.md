---
layout: lesson
title: "The Phone Book Through the Tunnel"
description: "Install Pi-hole and Unbound on the VPS so they answer only on the tunnel address."
summary: "DNS on the VPS answers only through WireGuard."
date: 2026-12-09
arc: 4
number: 9
part: "2 of 3"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "From the phone, on the tunnel, load a page through the VPS Pi-hole. Off the tunnel, the VPS does not answer DNS."
order: 409
last_checked: "2026-12-09"
---

The clerk sits in the corridor. Strangers on the pavement get no answer.

{% include goal.html text="By the end, a page loads through the tunnel, and the cloud firewall still has no public DNS rule." %}

{% include analogy.html text="The listen address is the door the clerk actually sits behind. You sit the clerk in the corridor, not on the pavement." %}

{% include before.html text="Move the Tunnel is done. Unbound Answers Quietly is done at home. The home helper can keep serving the house. This far clerk is only for the phone on the tunnel." %}

{% include parentbox.html text="You set the listen address to the tunnel address, not to every address. You do not open port 53 in the cloud firewall. If the only choice is listen on all interfaces, you stop. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Choosing listen on all interfaces. Fix: change it to the tunnel address using Pi-hole's own guide, or stop if that choice is missing. Undo: phones leave the tunnel and use ordinary DNS. The home helper can still be the house phone book. 2. Opening port 53 so the test is easier. Fix: delete that rule. Undo: an open resolver answers strangers, and this course does not build one. 3. Pointing the whole house at the far computer in this part. Fix: leave the router DNS on the home helper or the ISP default. Undo: the envelope still has the old DNS line." %}

{% include quiz.html question="What is an open resolver?" answer="A DNS server that answers the whole internet. This course does not build one." %}

{% include learnmore.html text="The next part proves the pavement door is shut by reading your own firewall page." path1="/appendix/listen-address/" label1="Listen address" path2="/appendix/open-resolver/" label2="Open resolver" path3="/lessons/a4-10-not-on-street/" label3="Next: Prove the Book Is Not on the Street" %}

1. A {% include term.html t="listen address" %} is the house number a service pays attention to.
2. An {% include term.html t="open resolver" %} answers lookups for anyone on the internet. Do not build one.
3. A parent follows the same official pages as at home: [Pi-hole's install page](https://docs.pi-hole.net/main/basic-install/) and, if the root-server test passes, [Pi-hole's Unbound guide](https://docs.pi-hole.net/guides/dns/unbound/). Use the download-first installer. Set DNS to listen on the WireGuard address from your paper, not on every address.
4. If the guide will not listen on that one address, stop. Write "would have listened to everyone." Do not open port 53. The home helper remains the house phone book.
5. On the phone, with the tunnel on, a parent sets DNS to that tunnel address and loads one page. Turn the tunnel off. The phone should use ordinary DNS again.
6. Look at the cloud firewall. Port 53 is still absent.
7. Checkpoint: you should now see a page that loaded on the tunnel, a phone that works with the tunnel off, and no public DNS rule.
8. Stuck? Go to the [Arc 4 help page](/arc-4-help/).

{% include progress.html %}
