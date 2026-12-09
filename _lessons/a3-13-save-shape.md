---
layout: lesson
title: "Save the Shape, Not the Secrets"
description: "Commit a sanitized config with placeholders and show that the private key is not in the repository."
summary: "Save a placeholder config in the private repo and prove the private key is absent."
date: 2026-12-09
arc: 3
number: 13
part: "1 of 1"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Commit a sanitized config with placeholders instead of keys and the real prefix. Pull it back. Show a parent that a search does not find the private key."
order: 313
last_checked: "2026-12-09"
---

You save the shape of the fort. You leave the keys in the envelope.

{% include goal.html text="By the end, the private repository has the shape of the setup and a parent can see that the private key is not in it." %}

{% include analogy.html text="A template is a form with blank lines. A script is a short checklist a parent can follow later. The blanks stay blank in Git." %}

{% include before.html text="Secrets Stay Out is done. Unbound and Knock From Outside are done, including their safe stops. The real keys are already in the vault and the envelope." %}

{% include parentbox.html text="You search the repository for the private key before you call this done. You do not upload a screenshot of the WireGuard app. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Committing the real WireGuard config because it was faster. Fix: delete it, treat the key as burned, make a new key pair, and commit only the template. Undo: the envelope holds the new private key. 2. Writing the real home prefix in the template. Fix: replace it with the words HOME-PREFIX-HERE before you save. Undo: if it was saved, edit it out and do not leave the old version described in a chat. 3. Calling this an official certificate. Fix: the printable card from this blog says it is a learning certificate. Undo: there is no outside qualification to cancel, because this blog does not issue one." %}

{% include quiz.html question="What goes into Git at the end of this arc?" answer="A template with placeholders. Not the private key, not recovery codes, not the real home prefix." %}

{% include learnmore.html text="This is the Chief point in the course plan when the main-path points are all earned. The card is a learning certificate from the CFSO blog, not an official qualification." path1="/appendix/template/" label1="Template" path2="/appendix/script/" label2="Script" path3="/lessons/a4-01-tiny-room/" label3="Next arc: A Tiny Room Far Away" %}

1. A {% include term.html t="template" %} is a config file with placeholders where secrets would be.
2. A {% include term.html t="script" %} here means a short checklist a parent can repeat. It can be a file of steps with blanks. It is not a place to paste live keys.
3. A parent creates a file in the private repository. It describes the helper in words: Pi-hole on the helper, Unbound only if that lesson finished, WireGuard on the listen port you wrote down, and whether the outside knock worked or the paper says CGNAT. Where a key would go, the file says PRIVATE-KEY-HERE. Where the home prefix would go, it says HOME-PREFIX-HERE.
4. Add a second short file that is only a checklist: vault, envelope, reservation paper, no port 53, private repository. Save both files the same way you saved the README.
5. Open the files on the website, or pull them into the second folder. Search for a real key and for a real house number. You should find the placeholder words instead.
6. Checkpoint: you should now see a parent agree the search is clean. Reaching this lesson on the main path is the Chief point in the course plan. Any card you print says: Learning certificate from the CFSO blog, not an official qualification.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
