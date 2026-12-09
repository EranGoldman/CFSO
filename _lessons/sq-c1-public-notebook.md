---
layout: lesson
title: "A Public Notebook"
description: "Make one harmless commit. This quest teaches Git again so it can stand alone."
summary: "Put one README in a repository a parent owns, with no secrets."
date: 2026-12-09
arc: 0
number: 4
part: "1 of 3"
rank: "Officer"
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Make one commit to a repository a parent owns. If the repo is public, the commit is a README with no secrets."
order: 904
last_checked: "2026-12-09"
side_quest: true
---

You save one harmless page. The page is allowed to be boring.

{% include goal.html text="By the end, one repository shows a README and nothing secret." %}

{% include analogy.html text="Git remembers versions. A commit is a saved page. GitHub is the shelf. A public shelf is a park bench: do not leave keys on it." %}

{% include before.html text="No earlier Git lesson is required. If you already did Secrets Stay Out, this part is a short repeat. A parent owns the account." %}

{% include parentbox.html text="You create the account and choose private or public on purpose. Public is only for a site with no secrets. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="A public repo that contains a real address or a key. Fix: delete the file, and if a key was pushed, treat it as burned. Undo: make a new key and keep it in the envelope." %}

{% include quiz.html question="What may the README contain?" answer="A title such as CFSO notes. Not a password, not a private key, not a home address." %}

{% include learnmore.html text="Jekyll on the desk is part 2. The site is still private to this computer." path1="/appendix/git/" label1="Git" path2="/appendix/commit/" label2="Commit" path3="/lessons/sq-c2-blog-desk/" label3="Next: The Blog on the Desk" %}

1. {% include term.html t="Git" %} remembers file versions. A {% include term.html t="repository" %} is the folder. A {% include term.html t="commit" %} is one saved snapshot. {% include term.html t="GitHub" %} is the website shelf.
2. A {% include term.html t="secret" %} does not belong here. An {% include term.html t="ignore file" %} can list names you refuse to save. Add one if you already know a filename you must keep out.
3. A parent creates a repository and a README that says this is a CFSO practice page. Follow GitHub's own docs to commit it. VERIFY the current clicks.
4. Open the file on the website and read it. Search for the word key. You want zero real keys.
5. Checkpoint: the README is visible to the parent account, and it is boring on purpose.

{% include progress.html %}
