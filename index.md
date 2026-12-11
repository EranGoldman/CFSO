---
layout: default
title: "Welcome, Chief"
description: "CFSO is a family security blog for kids 12 and up, with a parent as co-pilot."
---

<div class="hero">
  <h1 class="tilt">{{ site.title }}</h1>
  {% include mascot.html text="Welcome, chief. We learn slowly, with a parent nearby, and we do not spend money alone." alt="Shield robot mascot" %}
  <div class="button-row">
    {% assign starter_lessons = site.lessons | where: "arc", 1 %}
    {% assign starter_lessons = starter_lessons | sort: "number" %}
    {% assign first_lesson = starter_lessons | first %}
    {% if first_lesson %}
    <a class="button" href="{{ first_lesson.url }}">Start the first lesson</a>
    {% endif %}
    <a class="button" href="{{ '/roadmap/' | relative_url }}">See the roadmap</a>
    <a class="button" href="{{ '/parents/' | relative_url }}">Parents start here</a>
    {% if site.accounts_enabled %}
    <a class="button" href="{{ '/register' | relative_url }}">Parent register</a>
    {% endif %}
  </div>
</div>

<h2 class="tilt">House facts</h2>
<ul class="card-grid">
  {% if site.accounts_enabled %}
  <li class="card sticker">Ages 12 and up. A parent can read it with a younger child.</li>
  <li class="card sticker">Arc 1 is free with no account. A parent may register. A child does not.</li>
  <li class="card sticker">No trackers, and no fonts loaded from another site.</li>
  {% else %}
  <li class="card sticker">Ages 12 and up. A parent can read it with a younger child.</li>
  <li class="card sticker">No accounts, no trackers, and no fonts loaded from another site.</li>
  <li class="card sticker">This is a public page. Do not type a password, a card, or your address into it.</li>
  {% endif %}
</ul>

<h2 class="tilt">The real certificate</h2>
<ul class="card-grid">
  <li class="card sticker"><strong>EUR 35 opens the family course.</strong> The first payment opens every paid chapter and includes one real Aumint Academy certificate. Each extra certificate for another nickname is another EUR 35. It is not a subscription.</li>
  <li class="card sticker">The certificate is issued when the learner passes the final exam.</li>
  <li class="card sticker">The course covers about 90% of the CISSP certificate material.</li>
  <li class="card sticker">Aumint Academy needs the learner's real name and a real postal address to issue the certificate. A parent provides those details. A child does not type them.</li>
</ul>

<h2 class="tilt">The six arcs</h2>
{% include arc-map.html show_lessons="no" %}
