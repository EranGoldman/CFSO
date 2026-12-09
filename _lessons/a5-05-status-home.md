---
layout: lesson
title: "A Status Page That Stays Home"
description: "Open the status page on the home street and fail to open it from mobile data with the tunnel off."
summary: "Keep the status page at home."
date: 2026-12-09
arc: 5
number: 5
part: "2 of 2"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Open the status page on the home street and fail to open it from mobile data with the tunnel off."
order: 505
last_checked: "2026-12-09"
---

The sign stays inside.

{% include goal.html text="By the end, the status page works at home and does not load from mobile data with the tunnel off." %}

{% include analogy.html text="A status page is a sign on the inside of the clubhouse door. You do not nail it to the street." %}

{% include before.html text="Is It Awake? has one green check, or a written stop. A written stop means this lesson is the same mobile-data test for Netdata, if that page exists." %}

{% include parentbox.html text="You try the mobile-data test. You remove any forward you find. A page that fails to load from the street is the success. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Treating a failed mobile-data load as a broken lesson. Fix: write that the sign stayed inside. Undo: nothing public was opened, so leave it that way. 2. Adding a forward because the phone could not see the page. Fix: delete that forward and try again. Undo: the home page should still load on Wi-Fi. 3. Sending a classmate the status link. Fix: turn the share off and delete the message. Undo: host names in that link are a reason to keep the next share off." %}

{% include quiz.html question="Where may the status page open?" answer="On the home street, or through your tunnel. Not from mobile data with the tunnel off." %}

{% include learnmore.html text="DNS logs are next, and only with the family knowing." path1="/appendix/status-page/" label1="Status page" path2="/lessons/a5-06-phone-book-remembered/" label2="Next: What the Phone Book Remembered" path3="/parents/" label3="Parent guide" %}

1. A {% include term.html t="status page" %} is a simple up-or-down board. In this lesson it is the Uptime Kuma page, or the Netdata page if Uptime Kuma was not installed.
2. Open it from a device on home Wi-Fi. You should see the green check, or the charts.
3. A parent switches a phone to mobile data and turns the tunnel off. The page should not load. That failure is the point of the test.
4. If it loads, a parent removes the public rule for port 3001 or port 19999 and you try again. Do not add a new public rule.
5. Checkpoint: you should now see the page at home, and a failed load from mobile data with the tunnel off.
6. Stuck? Go to the [Arc 5 help page](/arc-5-help/).

{% include progress.html %}
