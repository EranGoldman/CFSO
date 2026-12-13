---
layout: page
title: "Side quests"
description: "Optional lessons: check an old computer, install Linux with Ventoy, publish a practice blog, try a local vault lab, put kid keys on a phone, add a second lock, map the house's gadgets, read a privacy policy like a detective, crack four spy ciphers, or design firewall rules for a website, a file server, and a VPN."
permalink: /side-quests/
---

<p>These quests sit beside the six arcs. They are not a seventh arc. They use your hands. A parent is the co-pilot, because a wrong click can erase a disk. Do them when a lesson sends you here. The points are stickers. They do not change the Officer and Chief lines on the main path.</p>

{% assign quests = site.lessons | where: "side_quest", true | sort: "number" %}
<div class="card-grid">
  {% for lesson in quests %}
  <a class="card card-link sticker" href="{{ lesson.url }}">
    <p class="meta-line">Side quest {{ lesson.number }} · {{ lesson.part }} · {{ lesson.time }}</p>
    <h3>{{ lesson.title }}</h3>
    <p>{{ lesson.summary }}</p>
    <p class="cost-line">{{ lesson.cost }}</p>
    {% include badge.html rank=lesson.rank %}
  </a>
  {% endfor %}
</div>

<p>A new USB stick can cost money. A parent pays in EUR. A free download can sit next to a paid button. Do not type a card.</p>
