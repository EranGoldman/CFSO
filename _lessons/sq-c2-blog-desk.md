---
layout: lesson
title: "The Blog on the Desk"
description: "Serve this kind of site on the family computer and load the home page locally."
summary: "See a Jekyll page in a browser on this computer. Nothing is public yet."
date: 2026-12-09
arc: 0
number: 5
part: "2 of 3"
rank: "Officer"
time: "30 minutes"
cost: "0 EUR"
points: 15
mission: "Serve the site on this computer and load the home page in a browser. Nothing is public yet."
order: 905
last_checked: "2026-12-09"
side_quest: true
---

The press runs on the desk. The shop is still closed.

{% include goal.html text="By the end, a browser on this computer shows the local home page." %}

{% include analogy.html text="Jekyll turns Markdown files into pages, like a printing press on the desk. Markdown is the simple writing format. The press is not the shop window yet." %}

{% include before.html text="A Public Notebook is done. VERIFY the current Jekyll install docs. A Pi may be tight. If the install complains about memory, stop and use the family computer. No VPS is required." %}

{% include parentbox.html text="You install from the official Jekyll docs. You do not open a port on the router. Co-pilot rule: you read and point, and a parent types secrets, approves any card, and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent." %}

{% include wrong.html text="Following a third-party install script that asks for a card. Fix: close it and use Jekyll's own documentation. Undo: uninstall only if a parent is sure the script changed the machine, using that script's own removal notes if they exist. Prefer not to have run it." %}

{% include quiz.html question="Who can see the page at the end of this part?" answer="A browser on this computer. Not the public internet." %}

{% include learnmore.html text="GitHub Pages is the shop window, in the last part." path1="/appendix/jekyll/" label1="Jekyll" path2="/appendix/markdown/" label2="Markdown" path3="/lessons/sq-c3-blog-lights/" label3="Next: The Blog Lights Up" %}

1. {% include term.html t="Jekyll" %} builds the site. {% include term.html t="Markdown" %} is the writing format of the lesson files.
2. A parent follows Jekyll's official installation page for this system. VERIFY. This lesson does not add a second command list.
3. A parent starts the local server the way those docs describe. Open the local page they name. You should see a home page.
4. Do not forward a port. Do not put a password in a lesson file.
5. Checkpoint: the browser on this computer shows the page, and a phone on mobile data cannot see it.

{% include progress.html %}
