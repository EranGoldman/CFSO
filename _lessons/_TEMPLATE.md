---
# Copy this file to _lessons/your-name.md (no leading underscore).
# Jekyll skips filenames that start with "_", and published: false is a second lock.
# Delete the published line on the real lesson.
layout: lesson
title: "Lesson title"
description: "One sentence for the browser and the social preview. Same idea as summary."
summary: "One sentence for the roadmap card and the mascot."
# jekyll-feed sorts by this date. Use the day you finished the draft.
date: 2026-12-09
arc: 1
number: 1
# Progress bar splits this text on " of " so keep the spaces.
part: "1 of 1"
# Cadet, Officer, or Chief. The base points are 10, 15, and 20.
rank: "Cadet"
# free or paid. Arc 1 with no field is free. Any other missing value is paid.
access: free
# main or side. Side-quest points do not move Officer or Chief.
track: main
time: "20 minutes"
# Say the money in EUR. Use 0 EUR when the family spends nothing.
cost: "0 EUR"
last_checked: "2026-12-09"
published: false
# Optional fallbacks if you would rather not use includes:
# goal: "..."
# analogy: "..."
# before: "..."
# parent: "..."
# wrong: "..."
# learn_more: "..."
# quiz_question: "..."
# quiz_answer: "..."
---

The first paragraph stays in the Steps section. It is also the bit the feed may quote. Write it in normal sentences.

{% comment %}
Put each include on its own line, at column 0, with a blank line before and after.
The lesson layout moves them into Goal, Analogy, Before You Start, Parent Box,
What Could Go Wrong, Learn More, and the quick check. The Markdown you write
outside the includes is the Steps section. Inline includes you CAN call inside
the steps: term.html, cheapest-first.html, cost-warning.html, hardware-fit.html,
mascot.html, badge.html.
{% endcomment %}

{% include goal.html text="What the reader can do when the lesson is over." %}

{% include analogy.html text="A comparison that uses a house, a fort, or a map." %}

{% include before.html text="Who is in the room, and what you will not touch yet." %}

{% include parentbox.html text="What the parent approves, types, or refuses." %}

{% include wrong.html text="The mistake that locks the family out, spends money, or leaks a secret." %}

{% include quiz.html question="A short question with one clear answer." answer="The answer, in one or two sentences." %}

{% include learnmore.html text="Where to go next on this site." path1="/parents/" label1="Parent guide" path2="/roadmap/" label2="Roadmap" %}

1. First step, in words a 12-year-old can read aloud.
2. Link a new word once, on its own, like this: {% include term.html t="backup" %}. The second time you include the same word, the book icon stays off.
3. If the lesson buys or rents a computer, put {% include cheapest-first.html %} in the steps and keep the paid card's warning.
4. Stop while a parent is still glad they sat down with you.
