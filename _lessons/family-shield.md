---
layout: lesson
title: "Build Your Family Shield"
description: "Choose the cheapest computer that could later run a small family helper, before anyone pays for a server."
summary: "Pick the cheapest computer for a future family helper, and leave accounts and cards with a parent."
date: 2026-12-09
arc: 6
number: 1
part: "1 of 1"
rank: "Officer"
access: paid
track: main
time: "45 minutes"
cost: "Starts at 0 EUR if you use an old computer. A new board or a server can cost money. See the four cards in the steps."
last_checked: "2026-12-09"
published: false
---

The shield is a computer you might use later. This lesson only picks it. It does not turn it on.

{% include goal.html text="Choose the cheapest machine that could later run a small family helper, and write down why, with a parent." %}

{% include analogy.html text="A shield is not the whole castle. It is one piece you can hold. Start with the shield the family already owns." %}

{% include before.html text="A parent is the co-pilot. No payment card is on the table. You are choosing, not buying, and you are not changing the router." %}

{% include parentbox.html text="You own every account. You approve any price in EUR. A free server account can ask for a card later, so you are the person who signs up, or you decide not to. The child does not open ports or paste a key into a chat." %}

{% include wrong.html text="Signing up with a card the child can see. Picking a paid server first because it looks fast. Changing the house DNS before you have a way back. Pasting a real WireGuard key into this public blog." %}

{% include quiz.html question="Which option do you look at first?" answer="An old computer or laptop the family already has, if it can stay at home and it is not the only copy of the family files." %}

{% include learnmore.html text="Read the words this lesson uses, then the parent rules." path1="/appendix/router/" label1="Router" path2="/appendix/dns/" label2="DNS" path3="/parents/" label3="Parent guide" %}

A family shield, on this blog, is a small computer that stays in the house. Later arcs may use it for a DNS helper such as Pi-hole, or for practice reading a pretend alert. Those installs are not in this lesson. WireGuard, the private-path tool, is a later arc too. A WireGuard key is a secret a parent keeps. It does not belong in a lesson file.

1. Walk through the cards below with a parent. Stop at the first choice that can do the job.
2. The box that joins your house to the internet is a {% include term.html t="router" %}. You are not logging in to it today.
3. Phones and laptops at home share a {% include term.html t="subnet" %}. Think of it as the street those devices live on. You do not need to renumber that street.
4. A {% include term.html t="DNS" %} helper answers name questions for the house. A parent decides later whether a {% include term.html t="DNS" %} helper is worth turning on.
5. A {% include term.html t="firewall" %} is the guest list for network traffic. Changing it is co-pilot work for another day.

{% include cheapest-first.html %}

{% include hardware-fit.html software="a small DNS helper, example numbers only" ram="512 MB example, re-check the project's page" disk="4 GB free example" cpu="1 core example" %}

6. If you chose an old computer, a parent confirms it is not holding the only copy of the photos. The backup lesson comes first if that is unclear.
7. Write the choice on paper: which option, the EUR cost (0 EUR is allowed), and the date. That paper is your last_checked note.
8. Pretend alert, for practice only: "A practice computer wanted to open a website." Your move is to tell a parent and stop. You do not block the whole house yourself.
