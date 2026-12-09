---
layout: lesson
title: "Secrets Stay Out"
description: "Add an ignore rule, copy the repo, and show that a practice secret did not travel."
summary: "Prove a practice secret stays off the private repository."
date: 2026-12-09
arc: 3
number: 6
part: "2 of 2"
rank: "Officer"
access: paid
track: main
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Add an ignore rule, clone the repo into a second folder, and show that a practice secret file did not travel. Delete the practice secret."
order: 306
last_checked: "2026-12-09"
---

You pack a fake secret on purpose, and you check that it missed the truck.

{% include goal.html text="By the end, the website shows the README and the ignore file, and the practice secret is gone from the computer and from the website." %}

{% include analogy.html text="An ignore file is a do-not-pack list on a suitcase. The secret sock never goes in the bag." %}

{% include before.html text="A Private Notebook is done and it is private. The only secret in this lesson is the words practice secret. A real password stays in the vault." %}

{% include parentbox.html text="You install Git from Git's own download page. You delete the practice file when the proof is done. You look at the website to confirm it never arrived. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="1. Testing with a real recovery code. Fix: do not. If you did, a parent regenerates that code on the official security page and updates the envelope. Undo: remove the file with GitHub's own help, and treat the code as burned. 2. The practice file shows up on the website. Fix: a parent deletes that file on the website. Undo: it only contained the words practice secret, so nothing real leaked. 3. Putting the ignore rule in after the secret was already saved. Fix: delete the saved copy first, then keep the ignore line. Undo: Git's own ignore page says an ignore rule does not hide a file that is already tracked." %}

{% include quiz.html question="What is a secret in this course?" answer="A password, a private key, a recovery code, or a real house number. It does not go in Git." %}

{% include learnmore.html text="Pi-hole can be installed now that the suitcase has a do-not-pack list." path1="/appendix/secret/" label1="Secret" path2="/appendix/ignore-file/" label2="Ignore file" path3="/lessons/a3-07-pi-hole/" label3="Next: Pi-hole Moves In" %}

1. A {% include term.html t="private repository" %} is one the parent's account can see. Private is not a reason to store real keys.
2. A {% include term.html t="secret" %} is a password, a private key, a recovery code, or a real network address.
3. An {% include term.html t="ignore file" %} lists names Git must not save. A parent adds a file named .gitignore in the repository on GitHub's website. The only line in it is practice-secret.txt. Git's ignore page, checked 2026-12-09, is [git-scm.com/docs/gitignore](https://git-scm.com/docs/gitignore). A line there is a pattern, and this line names that one file.
4. A parent installs Git from [git-scm.com/downloads](https://git-scm.com/downloads/) for this computer. Then they copy the repository into a second folder using the steps on the repository page itself. That second copy is a {% include term.html t="clone" %}.
5. In the second folder, create a file named practice-secret.txt. The words inside are practice secret. Nothing else.
6. A parent follows Git's own save steps. Then look at the file list on the website. practice-secret.txt should be absent. If it is there, a parent deletes it on the website.
7. Delete practice-secret.txt from the computer.
8. Checkpoint: you should now see the README and the ignore file on the website, and the practice file in neither place.
9. Stuck? Go to the [Arc 3 help page](/arc-3-help/).

{% include progress.html %}
