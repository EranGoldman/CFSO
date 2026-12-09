---
layout: lesson
title: "The Second Lock"
description: "Turn on two-factor authentication for the vault or a parent email, and print the recovery codes."
summary: "Add a second lock to the vault or email, and leave the recovery codes with a parent."
date: 2026-12-09
arc: 1
number: 5
part: "1 of 1"
rank: "Cadet"
time: "30 minutes"
cost: "0 EUR"
points: 10
mission: "Turn on two-factor authentication for the vault or the parent's email. Print the recovery codes and leave them with the parent."
order: 105
last_checked: "2026-12-09"
---

A stolen password should not be enough to open the family's front door.

{% include goal.html text="By the end, one important account has a second lock, and the recovery codes are on paper with a parent." %}

{% include analogy.html text="The password is the door key. The second lock is a bolt only your pocket can open. A text message is a bolt that someone else can sometimes steal." %}

{% include before.html text="Three Keys Move In is done. A parent has a phone. You will turn on one second lock, not every account in the house." %}

{% include parentbox.html text="You approve the authenticator app from the official store. You keep the printed codes. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="Turning on a second lock and throwing away the recovery codes. Fix: if the account still shows the codes, print them now. Undo: a parent uses the account's official recovery page while still logged in." %}

{% include quiz.html question="Why is an authenticator app a better second lock than a text message?" answer="A text message can be redirected. The app's code stays on a device a parent holds." %}

{% include learnmore.html text="Recovery codes wait for the envelope lesson. Do not photograph them." path1="/appendix/two-factor-authentication/" label1="Two-factor authentication" path2="/appendix/recovery-code/" label2="Recovery code" path3="/lessons/a1-06-passkeys/" label3="Next: Tap Instead of Type" %}

1. {% include term.html t="two-factor authentication" %} is a second lock. After the password, the site asks for another proof.
2. An {% include term.html t="authenticator app" %} shows a short code that changes. A parent installs it from the official store.
3. {% include term.html t="SMS" %} means a text message. This course treats a text message as a weaker second lock. Use it only if the site has no app choice.
4. A parent turns on the second lock for the vault or for the parent's email. Follow that site's own security page. This lesson does not invent the clicks.
5. A {% include term.html t="recovery code" %} is a backup code if the phone is lost. Print the codes or write them by hand. Leave them unfolded with a parent. No photo.
6. Checkpoint: the account asks for the second lock, and a parent is holding the paper codes.

{% include progress.html %}
