---
layout: lesson
title: "A Private Notebook"
description: "A parent creates a private Git repository and you add a README with no secrets."
summary: "Put one harmless README in a private repository a parent owns."
date: 2026-12-09
arc: 3
number: 5
part: "1 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "A parent creates a private repository and you add one README that contains no names, no addresses, and no keys. The parent owns the GitHub account."
order: 305
last_checked: "2026-12-09"
---

You practice the notebook with a boring page, before the helper has any secrets to leak.

{% include goal.html text="By the end, a private repository owned by a parent shows one README, and that file has no secrets." %}

{% include analogy.html text="Git is a notebook that remembers every saved version. A commit is one saved page. GitHub is a shelf for that notebook. Today's shelf is private." %}

{% include before.html text="A Parent Holds the Keys is done. A parent creates the GitHub account if it does not exist yet. You do not put a real name on a public profile. No payment card. No family address." %}

{% include parentbox.html text="You own the GitHub account. You set the repository to private before it is created. You read the README before it is saved. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. A public repository. Fix: stop adding files. A parent changes the visibility to private on GitHub's own page. Undo: the README in this lesson has no secrets, so privacy is the whole repair. 2. Typing a real address or a Wi-Fi passphrase into the README. Fix: delete those words before saving. Undo: if they were saved, a parent edits the file and removes them, then treats a real passphrase as something to change later from the vault. 3. Putting the repository under the kid's own account. Fix: the owner menu must be the parent. Undo: leave the kid's empty attempt unused and create the private one on the parent account." %}

{% include quiz.html question="Who owns the GitHub account?" answer="A parent. The repository is private. The README has no secrets." %}

{% include learnmore.html text="Part 2 proves a practice secret does not travel." path1="/appendix/git/" label1="Git" path2="/appendix/repository/" label2="Repository" path3="/lessons/a3-06-secrets-stay-out/" label3="Next: Secrets Stay Out" %}

1. {% include term.html t="Git" %} remembers versions of files. A {% include term.html t="repository" %} is the project folder it remembers.
2. A {% include term.html t="commit" %} is one saved snapshot with a short note. {% include term.html t="GitHub" %} is the website a parent uses to hold the repository.
3. A parent opens GitHub's own guide, [Creating a new repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository). Checked 2026-12-09, it starts at the upper-right of GitHub and then New repository.
4. The owner is the parent's account. The name can be cfso-helper-notes. Do not use a family name. The visibility choice is Private. Add a README. Then create the repository.
5. The README says CFSO helper notes. No names, no addresses, no keys. You may type that sentence. A parent reads it and saves it.
6. Checkpoint: you should now see the word Private on the repository, and a search of the README finds no password and no house number.
7. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
