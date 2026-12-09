---
layout: lesson
title: "What the Phone Book Remembered"
description: "With the family told, find one known device in the DNS log and explain one line. The sample in this lesson is fiction."
summary: "Read one DNS log line with consent, using a fake example in the lesson."
date: 2026-12-09
arc: 5
number: 6
part: "1 of 1"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "With everyone at home told, find one known device in the DNS log and explain one line. The sample line in the lesson uses a fake name."
order: 506
last_checked: "2026-12-09"
---

You read one line, and the house knows you are reading.

{% include goal.html text="By the end, you have told the household, explained one lookup in the room, and posted no screenshot." %}

{% include analogy.html text="The log is the phone book's memory. Consent means the people in the house know you are reading it." %}

{% include before.html text="One Phone Tries the Filter is done. You will use the query list on the Pi-hole page, at home or through the tunnel. You will not copy a real line into this blog." %}

{% include parentbox.html text="You tell the household first. You do not screenshot the log into a chat. You close the page when the one sentence is said. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Reading a sibling's lookups in secret. Fix: close the log and tell a parent. Undo: you cannot unsee a line. You can stop, and you do not repeat it as gossip. 2. Pasting a real lookup into a chat or a model. Fix: delete the message. Undo: ask the parent to delete it from any place it already landed. 3. Hunting through old days of logs for a surprise. Fix: one known device, one sentence, then close the page. Undo: the rest of the log can wait for another day when the house has said yes again." %}

{% include quiz.html question="What is consent here?" answer="A clear yes from the people whose lookups you are about to read." %}

{% include learnmore.html text="The heavy watch has a size test before it is installed." path1="/appendix/dnsmasq/" label1="dnsmasq" path2="/appendix/consent/" label2="Consent" path3="/lessons/a5-07-heavy-gate/" label3="Next: The Heavy Watch Looks at the Door" %}

1. {% include term.html t="consent" %} means the family has been told, and has said yes.
2. {% include term.html t="dnsmasq" %} is the small DNS program inside Pi-hole. Pi-hole's own docs, checked 2026-12-09, call the engine pihole-FTL and say it contains dnsmasq. The page you open is the query log. Use the name that screen shows.
3. The sample line in this lesson is fiction: a device asked for example.invalid. That name is not your family. Say that sentence aloud so you know what an explanation sounds like.
4. A parent tells anyone at home. If someone says no, close the log. The fiction sentence is then the whole mission.
5. If the house says yes, open the Pi-hole query log from the home page or through the tunnel. Find one device you recognise. Say what it asked for, in one sentence, in the room. Do not copy the real line into the blog, a chat, or a model.
6. Checkpoint: you should now see one spoken sentence, a household that was asked, and no screenshot posted.
7. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
