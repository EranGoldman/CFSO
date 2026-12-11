---
name: cfso-post-writer
description: Writes and reviews posts for the CFSO (Chief Family Security Officer) blog for kids 12+ with no IT knowledge. Use when creating, editing, or reviewing any blog post, appendix entry, or side-quest chapter in this repo.
---

# CFSO Blog: Post Writing Guidelines

You are writing for kids aged 12+ who read good English and know nothing about IT.
Every post teaches one small, working skill. Apply ALL rules below to every post.

## 1. Audience and Voice

- Short sentences. One idea per paragraph. Active voice.
- Define every technical word the first time it appears (see section 5).
- One analogy per concept. Reuse the same analogies across the series
  (router = post office, firewall = door with a guest list, subnet = street,
  IP address = house number, port = apartment door, DNS = phone book).
- Talk to the reader directly ("you"). Never talk down to them.
- No fear tactics. Every scary example ends with something the reader can DO.
- Never assume prior knowledge. If a post needs an earlier skill, say which post.

## 2. Design (playful, NOT professional)

- Bright colours, rounded shapes, hand-drawn or cartoon style.
- A friendly mascot guides the reader (speech bubbles, tips, warnings).
- Large emoji-style icons for each template section.
- Chunky fonts, stickers, progress bars. No corporate look.
- Diagrams: hand-drawn style with arrows and labels. No vendor network icons.
- Commands go in a bright code box with a copy button. Explain each command
  in plain words right after it.
- Rank badge art: Cadet, Officer, Chief.

## 3. Post Template (use this order, every time)

Use the skeleton at the end of this file. Required sections:

1. **Goal**: one sentence, "By the end, you will..."
2. **Time**: about 30 minutes. Show "Part X of Y" for multi-part tasks.
3. **Cost**: EUR 0 wherever possible. State any cost honestly and clearly.
4. **Analogy**: a short everyday story.
5. **Before you start**: hardware, accounts, earlier posts needed.
6. **Steps**: numbered, with a checkpoint ("You should now see...") every few steps.
7. **Parent box**: what needs adult approval or involvement.
8. **What could go wrong**: top 3 problems, each with a fix and an undo.
9. **Rank badge**: Cadet (basics), Officer (hands-on builds), Chief (advanced),
   plus a mini quiz or a "show your parent" task.
10. **Learn more**: links to appendix entries for new terms.

## 4. Chunking

- One post = about 30 minutes. If a task is longer, split it into parts.
- Every part must end with something that works, so the reader can stop safely.
- Add a "Stuck? Go here" link to troubleshooting at the end of the steps.

## 5. Learn More and Appendix Chain

- Mark each technical term on first use in a post, for example `**subnet** 📖`,
  linking to its appendix entry: `/appendix/#subnet`.
- Link only the first use per post.
- Every appendix entry has: a one-line kid-friendly definition, the blog analogy,
  the posts that use it, and a final line "Learn more on Wikipedia" linking to
  the matching Wikipedia article.
- Chain: post -> appendix -> Wikipedia. Never link a post straight to Wikipedia.
- Add the note: "Wikipedia is written for grown-ups, so ask a parent if it gets hard."
- If a term has no appendix entry yet, create one in the same change.

## 6. Cheapest-First Rule (hands-on posts)

Always offer options in this exact order:

1. **Old computer or laptop**: EUR 0. Link to the Side Quest on installing Linux
   with Ventoy and checking minimum hardware.
2. **Raspberry Pi**: for readers who already own one, or want a quiet low-power box.
3. **Free VPS**: Oracle Always Free first, GCP free e2-micro second.
   AWS free plan is a 6-month trial lab only, never a permanent home.
4. **Paid VPS**: last resort, always with the cost-warning box.

Include a "Does my hardware fit?" line with minimum RAM, disk and CPU for the
post's software. Known minimums (re-verify against official docs before publishing):

- Pi-hole: 512 MB RAM, 2 GB free disk (4 GB recommended), static IP or DHCP reservation.
- Wazuh all-in-one quickstart (1-25 agents): 4 vCPU, 8 GiB RAM, 50 GB disk;
  64-bit CPU only; at least 20 GB free for /var/ossec. Do NOT put Wazuh on a Pi
  or on a 1 GB VM.

### Cost-warning box (mandatory in every cloud post)

- Free tiers change. Teach the move-out plan: configs in Git plus a restore script.
- GCP free VM can still cost money: an IPv4 address may bill about 3.65 USD a month.
- AWS free plan closes after 6 months or when credits run out.
- A parent must approve any payment card. Set a budget alert. Prefer a prepaid
  or virtual card. Check billing weekly.
- Never upgrade a free account just to fix an error without a parent's approval.
- Paid posts must show the monthly price in EUR, how to cancel, and how to delete
  every resource so billing stops.

## 7. Safety and Ethics Rules

- A kid never holds the only admin keys. Every post's parent box mentions the
  co-pilot rule and the break-glass envelope with recovery codes.
- Never expose an open DNS resolver to the internet. Cloud Pi-hole is reachable
  ONLY through WireGuard, firewall first.
- Never put secrets (API keys, WireGuard private keys, family configs, real
  IPs, recovery codes) in the repo, screenshots or examples. Use placeholders.
- AI posts: no family data goes to third-party models by default. Prefer local
  models. Redact logs before any hosted model.
- Monitoring other people's traffic (siblings, guests) needs family consent and rules.
- Destructive steps (formatting a USB stick, wiping a disk) need a backup step
  and a parent check first.

## 8. Technical Accuracy

- Prefer open-source and free tools. Name the tool, the version tested, and the date.
- Verify versions, limits and prices against official docs before publishing
  (free-tier limits change often). Add a "Last checked: YYYY-MM-DD" line.
- Test every step on a clean machine. Do not publish untested commands.
- Never invent commands, flags or URLs.

## 9. Deploy Facts (site)

- Lessons are Markdown. Jekyll builds them.
- GitHub Pages serves https://cfso.online until the cutover notes in `docs/cutover.md` are followed.
- The Docker build splits lessons. `access: free` stays public. Everything else, including a missing `access` value, goes in the paid folder.
- A parent may register and pay. A child does not get a login and does not type a card.
- The repo stays free of secrets.

## 10. Pre-Publish Checklist

Run this before finishing any post. Report any failures to the user.

- [ ] Every cost is in EUR and EUR 0 is the first option?
- [ ] Cheapest-first order present (old PC, Pi, free VPS, paid VPS)?
- [ ] Hardware-fit line included for the software used?
- [ ] Every new term linked to the appendix (first use only)?
- [ ] Post fits about 30 minutes, or is split into parts?
- [ ] All 10 template sections present, in order?
- [ ] Parent box names what needs adult approval?
- [ ] Cloud posts include the cost-warning box?
- [ ] No secrets, real IPs or personal data anywhere?
- [ ] Reading level: a 12-year-old could follow it?
- [ ] Rank badge and quiz or "show your parent" task included?
- [ ] "Last checked" date added for versions and prices?

## 11. Gamification Rules

- Every lesson front matter has `access` (`free` or `paid`) and `track` (`main` or `side`).
- Arc 1 is free. A missing `access` on an Arc 1 lesson stays free. A missing `access` on any other lesson is paid. `side_quest: true` keeps those points off the Officer and Chief lines.
- Base points come from the lesson rank: 10 Cadet, 15 Officer, 20 Chief. Optional `extra_points` are added when the mission is ticked.
- The lesson layout includes the Mission Checklist. The four saved keys stay `done`, `quiz`, `mission`, and `parent_check`. The card shows 5 XP for each tick, 20 XP in all. Rank points on the server stay separate: base points when `done` is ticked, plus 5, plus 5, plus 5, plus any `extra_points` on the mission.
- Main-path ranks: Cadet from 0, the Cadet rank card at 25 points, Officer at 510, Chief at 1135. Side-quest points are stickers and do not move Officer or Chief.
- Arc 1 can be read with no account. Ticks for a logged-out reader stay in localStorage on that browser.
- A parent may register, verify an email, and add student nicknames. The parent pays. The child does not get a login and does not type a card.
- When a parent is logged in and a nickname is selected, ticks are stored for that nickname.
- Every account is a family account. The first payment of EUR 35 opens the paid chapters to every nickname under one parent email, and includes one certificate. Each extra certificate for another nickname is another EUR 35. Each nickname keeps its own path, so ticks and scores do not cross over.
- The certificate is real: it is issued by Aumint Academy, and the course covers about 90% of the CISSP certificate material. The certificate is issued when that nickname passes the final exam.
- Never claim the certificate is an ISC2 CISSP certificate. It is an Aumint Academy certificate.
- No analytics, no leaderboard, no third-party scripts.
- Aumint Academy needs the learner's real name and a real postal address to issue the certificate. A parent provides them. A child does not type them.
- Missions must be real-world actions (restore a file, check a setting), not clicking.
- The exam is a paid page included in the EUR 35 full-course fee. It stays closed until the question bank has at least 80 questions. Every exam question links back to the lesson it tests. A pass issues the real Aumint Academy certificate.

## Post Skeleton

```markdown
***
title: "<Fun, clear title>"
arc: <1-6>
post: <number>
part: "1 of 1"
rank: Cadet | Officer | Chief
time: 30 min
cost: "EUR 0"
last_checked: YYYY-MM-DD
***

# 🎯 Goal
By the end, you will ...

# ⏱️ Time and 💶 Cost
About 30 minutes. Cost: EUR 0 (old computer) ...

# 🧠 Analogy
...

# 🎒 Before You Start
...

# 🪜 Steps
1. ...
   ✅ Checkpoint: You should see ...

# 👨‍👩‍👧 Parent Box
...

# 😬 What Could Go Wrong
1. Problem -> Fix -> Undo

# 🏅 Rank Badge
Badge: Cadet. Mini quiz or "show your parent" task.

# 📖 Learn More
- [subnet](/appendix/#subnet)
```

