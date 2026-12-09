---
layout: page
title: "Appendix"
description: "Short definitions for the CFSO blog, in alphabetical order."
permalink: /appendix/
---

<p>These are the words the lessons use. They are listed from A to Z. The link on a name stays on this page. The full page adds the lessons that use the word.</p>
<p class="grownup-note">Wikipedia is written for grown-ups, so ask a parent if it gets hard.</p>

{% assign terms = site.appendix | sort: "title" %}
<ul class="appendix-jump">
  {% for term in terms %}
  <li><a href="#{{ term.slug }}">{{ term.title }}</a></li>
  {% endfor %}
</ul>

{% assign last_letter = "" %}
{% for term in terms %}
  {% assign letter = term.title | slice: 0, 1 %}
  {% if letter != last_letter %}
  <h2 id="letter-{{ letter }}">{{ letter }}</h2>
  {% assign last_letter = letter %}
  {% endif %}
  <article class="card" id="{{ term.slug }}">
    <h3><a href="#{{ term.slug }}">{{ term.title }}</a></h3>
    <p>{{ term.definition }}</p>
    <p><strong>Analogy:</strong> {{ term.analogy }}</p>
    <p><a href="{{ term.url }}">Open the full page</a></p>
  </article>
{% endfor %}
