---
layout: lesson
title: "One Test Message"
description: "Send one fake CHECK message to a parent's phone, or keep the paper digest."
summary: "Deliver one test alert message, or stay on paper if no safe path exists."
date: 2026-12-09
arc: 6
number: 6
part: "1 of 1"
rank: "Chief"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 20
mission: "Send one message that says test alert: CHECK, fake example. A parent receives it. No raw DNS log in the message."
order: 606
last_checked: "2026-12-09"
---

One message. Fake words. A parent sees it.

{% include goal.html text="By the end, a parent has seen the fake CHECK line on a phone, or the paper digest was the chosen delivery." %}

{% include analogy.html text="A bot is a program that can send a message. Signal's own official chat is not that program. A parent typing the sentence in the official app is enough. Paper still counts." %}

{% include before.html text="Family Rules and The Paper Digest are done. The message text is fixed. It contains no DNS log." %}

{% include parentbox.html text="You send or receive the fake line. You do not install an unofficial Signal program. If you create a Telegram bot, you own it and the token stays in the vault. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Connecting a bot to the live DNS log. Fix: do not. Send only the test sentence. Undo: if a token was saved in a file, a parent revokes it on BotFather and stores the new one in the vault. Never commit a token. 2. Installing an unofficial Signal tool because a bot button is missing. Fix: delete it without running it. Undo: a parent types the sentence in the official Signal app instead. 3. Putting a real lookup in the message so it looks useful. Fix: delete the message and send the fake line only. Undo: the paper digest has no real names, and it can be the delivery instead." %}

{% include quiz.html question="What is the text of the test message?" answer="test alert: CHECK, fake example. Not a real log." %}

{% include learnmore.html text="Incident Day starts with a practice account, not the family's only email." path1="/appendix/bot/" label1="Bot" path2="/appendix/signal/" label2="Signal" path3="/lessons/a6-07-weird-login/" label3="Next: Incident Day, The Weird Login" %}

1. A {% include term.html t="bot" %} is a program that sends a message for you. {% include term.html t="Signal" %} is the app to open first. {% include term.html t="Telegram" %} is a fallback a parent may own.
2. A parent reads [Signal's official-chat page](https://support.signal.org/hc/en-us/articles/10933746286746-Signal-Official-Chat). Checked 2026-12-09, that page describes one official chat. It is one-way. You cannot reply to it. It is not a bot this family can send from. Do not install an unofficial Signal program.
3. A parent may type this exact sentence in the official Signal app to another parent phone: test alert: CHECK, fake example.
4. If you want a bot instead, a parent follows [Telegram's BotFather page](https://core.telegram.org/bots/features). Checked 2026-12-09, it says to message @BotFather and send /newbot. The token goes in the vault, not in Git. Telegram's own FAQ says a bot does not run by itself without a program behind it. If that program is more than this half hour, skip it.
5. If no phone message is sent, show the paper digest. That completes the mission.
6. Checkpoint: you should now see a parent who has read the fake line, or the paper digest chosen on purpose. No raw DNS log was sent.
7. Stuck? Go to the [Arc 6 help page](/arc-6-help/).

{% include progress.html %}
