---
layout: lesson
title: "A Tunnel in the House"
description: "Bring up WireGuard and connect a phone while it is still on home Wi-Fi. Do not port-forward yet."
summary: "Connect a phone to WireGuard on the home Wi-Fi. No port forward yet."
date: 2026-12-09
arc: 3
number: 11
part: "1 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Bring up WireGuard and connect the phone on home Wi-Fi. No port forward. The private key goes in the vault and the envelope, never in Git."
order: 311
last_checked: "2026-12-09"
---

You build the corridor while everyone is still inside the house.

{% include goal.html text="By the end, a phone on home Wi-Fi shows the WireGuard tunnel is up, and the router has no new port forward." %}

{% include analogy.html text="A VPN tunnel is a private corridor between two post offices. WireGuard builds that corridor. A peer is one end, such as the helper or the phone." %}

{% include before.html text="Secrets Stay Out is done. The phone is on home Wi-Fi. A parent uses WireGuard's own install page for the helper, and the store links on that same page for the phone." %}

{% include parentbox.html text="You create the keys and store the private key in the vault and the envelope. You do not commit it. You do not forward a port in this part. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Pasting a private key into the repository. Fix: remove it and treat that key as burned. Undo: a parent makes a new key pair from the quick start and deletes the old peer. 2. Adding a port forward because the phone did not connect. Fix: delete the forward. Undo: this part is supposed to work on home Wi-Fi with no forward. The next lesson tries the outside. 3. Installing a VPN app from an ad. Fix: delete it. Undo: the phone app comes from the store link on WireGuard's install page." %}

{% include quiz.html question="Which half of the key may sit in the private repository later?" answer="The public key. The private key stays in the vault and the envelope." %}

{% include learnmore.html text="Knocking from outside is the next part, and CGNAT may stop you. That stop is allowed." path1="/appendix/wireguard/" label1="WireGuard" path2="/appendix/private-key/" label2="Private key" path3="/lessons/a3-12-knock-outside/" label3="Next: Knock From Outside" %}

1. {% include term.html t="WireGuard" %} is the VPN this course builds. A {% include term.html t="VPN" %} is a private path across a network. A {% include term.html t="tunnel" %} is that wrapped path.
2. A {% include term.html t="peer" %} is one end. A {% include term.html t="private key" %} stays in the vault and the envelope. A {% include term.html t="public key" %} may be shared. It still does not need to be in Git today.
3. A parent opens [WireGuard's install page](https://www.wireguard.com/install/) and uses the section that names this helper's system. If the page does not name that system, stop and write "no package line" on the paper. Do not borrow a line from a different system. The phone app is the App Store or Play Store link on that same page, not a search ad. Checked 2026-12-09.
4. A parent follows [WireGuard's quick start](https://www.wireguard.com/quickstart/) to make the keys and the two peers. Do not copy the example house numbers from that page into this blog. Write the tunnel numbers on paper. If an example street is already your home street, a parent picks a different private street and writes that choice on paper.
5. The private key goes in the vault and the envelope before the phone connects. It does not go in Git.
6. Connect the phone while it is still on home Wi-Fi. Load one page. Do not add a port forward.
7. Checkpoint: you should now see the phone say the tunnel is up, one page loaded, and no new forward on the router.
8. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
