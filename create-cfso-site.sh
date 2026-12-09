#!/usr/bin/env bash
# CFSO: Chief Family Security Officer
# One-shot Jekyll scaffold for GitHub Pages. Run it from an empty folder.
# Change the variables below, then run. They are the only place the
# GitHub names and the public address need to be edited.
USERNAME="erangoldman"
REPO="CSFO"
# Public site. This is a custom domain on the project repo above.
# GitHub Pages serves a custom domain from the site root, so BASEURL is empty
# (not "/CSFO"). A project site without a custom domain would use BASEURL="/CSFO"
# and SITE_URL="https://erangoldman.github.io".
# Do not set BASEURL to a lone "/".
SITE_URL="https://cfso.online"
BASEURL=""
SITE_HOST="${SITE_URL#https://}"

# ---------------------------------------------------------------------------
# Notes that were checked against upstream files on 2026-12-09. If a build
# disagrees with one of these, trust the build log over this comment.
#
# 1. actions/jekyll-build-pages does not run `bundle exec jekyll build`.
#    Its entrypoint calls the github-pages gem's `github-pages build`.
#    The action's own Gemfile pins github-pages 232, and that gem pins
#    Jekyll 3.10.0. A Gemfile that requires Jekyll 4 makes the action print
#    a warning and then build with Jekyll 3.10 anyway. This scaffold's
#    Liquid stays inside what Jekyll 3.10 and Jekyll 4 both do.
#    Local preview is Jekyll 4, from the Gemfile (`~> 4.3`, so 4.x and not 5).
#    The action's warning points at:
#    https://jekyllrb.com/docs/continuous-integration/github-actions/
#    That page's "Jekyll" workflow (ruby/setup-ruby + bundle exec) is how
#    you would force Jekyll 4 on Actions. This file does not do that,
#    because the requested workflow must call actions/jekyll-build-pages.
#
# 2. Action tags below are copied from
#    actions/starter-workflows pages/jekyll-gh-pages.yml on main
#    (checkout@v4, configure-pages@v5, jekyll-build-pages@v1,
#    upload-pages-artifact@v3, deploy-pages@v5). The jekyll-build-pages
#    README example still shows deploy-pages@v4. The branch here is main,
#    not the starter's "$default-branch" placeholder.
#    `source` and `destination` are documented inputs of jekyll-build-pages.
#    configure-pages does not rewrite _config.yml baseurl. The committed
#    baseurl is what the build uses.
#
# 3. The github-pages gem defaults `theme` to jekyll-theme-primer and
#    unions its DEFAULT_PLUGINS into `plugins` (configuration.rb and
#    plugins.rb). _config.yml sets `theme: null`, which that file documents
#    as the off switch. _config.yml lists only jekyll-feed, jekyll-seo-tag,
#    and jekyll-sitemap. On the Actions build the gem still adds its default
#    plugins (optional front matter, readme index, default layout, and
#    others). They are not listed on purpose. README.md is excluded so the
#    readme-index plugin cannot replace the home page.
#
# 4. Lesson sections: Jekyll renders the page body before the layout, so a
#    variable set in the body is not relied on to fill the layout. Slot
#    includes print a marker div. The layout pulls the markers back out in
#    the required order. take-slot.html uses {% include %}, which shares
#    assign scope with the layout. Do not switch those calls to {% render %};
#    render isolates assigns and the sections would come out empty.
#
# 5. Gemfile.lock is gitignored. The Pages action does not install it, and
#    a lock created on another Ruby can make the action's `bundle check`
#    warn. Commit a lock only if you want reproducible local installs.
#
# 6. Wikipedia URLs are the English articles named in each appendix file.
#    If an article is renamed, the link goes stale; re-check before publish.
# ---------------------------------------------------------------------------

set -euo pipefail

if [[ $# -gt 1 ]]; then
  echo "Usage: $0 [--force]" >&2
  exit 1
fi
FORCE=0
if [[ $# -eq 1 ]]; then
  if [[ "$1" != "--force" ]]; then
    echo "Unknown argument: $1" >&2
    echo "Usage: $0 [--force]" >&2
    exit 1
  fi
  FORCE=1
fi

if ! [[ "$USERNAME" =~ ^[A-Za-z0-9][A-Za-z0-9-]*$ ]]; then
  echo "USERNAME must use letters, numbers, and hyphens only." >&2
  exit 1
fi
if ! [[ "$REPO" =~ ^[A-Za-z0-9][A-Za-z0-9._-]*$ ]]; then
  echo "REPO must use letters, numbers, dots, underscores, and hyphens only." >&2
  exit 1
fi
if [[ -n "$BASEURL" && ! "$BASEURL" =~ ^/[A-Za-z0-9._/-]+$ ]]; then
  echo "BASEURL must be empty or a path like /repo-name." >&2
  exit 1
fi
if [[ "$BASEURL" == "/" ]]; then
  echo "BASEURL must not be a lone slash. Use empty for a user site or a custom domain." >&2
  exit 1
fi
if ! [[ "$SITE_URL" =~ ^https://[A-Za-z0-9.-]+$ ]]; then
  echo "SITE_URL must look like https://cfso.online with no path and no trailing slash." >&2
  exit 1
fi
if [[ "$SITE_HOST" != "${SITE_URL#https://}" || -z "$SITE_HOST" ]]; then
  echo "Could not read the hostname from SITE_URL." >&2
  exit 1
fi

script_name=$(basename -- "$0")
shopt -s dotglob nullglob
others=()
for entry in *; do
  base=$(basename -- "$entry")
  if [[ "$base" == "$script_name" ]]; then
    continue
  fi
  others+=("$base")
done
shopt -u dotglob nullglob

if ((${#others[@]} > 0)) && ((FORCE == 0)); then
  echo "This folder is not empty. Refusing to write files." >&2
  echo "Pass --force to overwrite the scaffold files. Unknown files are left in place." >&2
  echo "A .git directory counts as not empty. Use --force after git init." >&2
  printf '  %s\n' "${others[@]}" >&2
  exit 1
fi

mkdir -p \
  .github/workflows \
  _layouts \
  _includes \
  _lessons \
  _appendix \
  assets/css \
  assets/img \
  roadmap \
  appendix \
  side-quests

# The script file itself is excluded from the emptiness check, so a second
# run in a folder that only contains this script is allowed. --force
# overwrites scaffold paths and does not delete anything else.

cat <<'EOF' > .gitignore
# Jekyll build output and caches
_site/
.jekyll-cache/
.sass-cache/

# Bundler
vendor/
.bundle/

# Gemfile.lock is ignored on purpose. actions/jekyll-build-pages does not
# install this project's Gemfile; it builds with the github-pages gem.
# A lockfile made on a different Ruby can also trip that action's bundle check.
# For a reproducible local install, delete this line and commit Gemfile.lock
# after you run `bundle lock`.
Gemfile.lock
EOF

cat <<'EOF' > Gemfile
# frozen_string_literal: true

source "https://rubygems.org"

# Local preview: Jekyll 4.x (`~> 4.3` means >= 4.3 and < 5.0).
# The GitHub Actions workflow does not install this file. See the note at
# the top of .github/workflows/pages.yml and of the scaffold script.
gem "jekyll", "~> 4.3"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.17"
  gem "jekyll-seo-tag", "~> 2.8"
  gem "jekyll-sitemap", "~> 1.4"
end

# Ruby 3 dropped webrick from the default gems. `jekyll serve` needs it.
# It is not a Jekyll plugin and it is not used by the Pages build.
gem "webrick", "~> 1.8"

# The next gems match the Gemfile that `jekyll new` writes so Windows and
# JRuby can run `jekyll serve`. They are not Pages plugins.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]
gem "http_parser.rb", "~> 0.6.0", :platforms => [:jruby]
EOF

cat <<'EOF' > _config.yml
# CFSO site config. Filled by the scaffold script from SITE_URL, USERNAME, REPO, BASEURL.
# Reminder: baseurl must be "/REPO" for a project site and "" for a user site.
# This repo is erangoldman/CSFO with the custom domain cfso.online, so baseurl is "".

title: "CFSO: Chief Family Security Officer"
description: "A kids' blog about family security for ages 12 and up. Passwords, backups, networks, and small home projects, with a parent as co-pilot."
# author.name is the project, not a person.
author:
  name: "CFSO"
lang: en
url: "%%SITE_URL%%"
baseurl: "%%BASEURL%%"

markdown: kramdown

# theme: null is YAML null, not the word "null" in quotes.
# actions/jekyll-build-pages loads the github-pages gem, which would
# otherwise set the theme to jekyll-theme-primer. null is the off switch
# documented in that gem's configuration.rb. There is no remote theme.
theme: null

plugins:
  - jekyll-feed
  - jekyll-seo-tag
  - jekyll-sitemap

# jekyll-feed always also emits an empty posts feed at /feed.xml
# (its generator adds the posts collection back). Lessons are here:
# /feed/lessons.xml
feed:
  collections:
    - lessons

collections:
  lessons:
    output: true
    permalink: /lessons/:name/
  appendix:
    output: true
    permalink: /appendix/:name/

defaults:
  - scope:
      path: ""
      type: lessons
    values:
      layout: lesson
  - scope:
      path: ""
      type: appendix
    values:
      layout: appendix
  - scope:
      path: ""
      type: pages
    values:
      layout: page

exclude:
  - README.md
  - Gemfile
  - Gemfile.lock
  - vendor
  - .bundle
  - "*.sh"
EOF

cat <<'EOF' > .github/workflows/pages.yml
# Build and deploy with GitHub Actions. This is not the legacy branch build.
# Turn it on under Settings > Pages > Build and deployment > Source: GitHub Actions.
#
# Tags copied from actions/starter-workflows pages/jekyll-gh-pages.yml (main,
# read 2026-12-09): checkout@v4, configure-pages@v5, jekyll-build-pages@v1,
# upload-pages-artifact@v3, deploy-pages@v5. The branch is main, as requested
# for this project (the starter file uses a $default-branch placeholder).
#
# jekyll-build-pages runs `github-pages build` (Jekyll 3.10.0 via
# github-pages gem 232). It does not install the Jekyll 4 Gemfile. If the
# log warns that the Gemfile cannot be satisfied, the build is still using
# Jekyll 3.10. The templates in this repo are written for both.

name: Deploy Jekyll with GitHub Pages dependencies preinstalled

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

# From the starter workflow: one Pages deployment at a time, and do not
# cancel a deploy that has already started.
concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Build with Jekyll
        uses: actions/jekyll-build-pages@v1
        with:
          source: ./
          destination: ./_site
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
EOF

cat <<'EOF' > _layouts/default.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  {% seo %}
  {% feed_meta %}
  <link rel="alternate" type="application/atom+xml" title="{{ site.title | escape }} lessons" href="{{ '/feed/lessons.xml' | relative_url }}">
  <link rel="icon" href="{{ '/assets/img/mascot.svg' | relative_url }}" type="image/svg+xml">
  <link rel="stylesheet" href="{{ '/assets/css/style.css' | relative_url }}">
  {% if page.permalink == "/404.html" %}
  <meta name="robots" content="noindex">
  {% endif %}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="{{ '/' | relative_url }}">
      <img src="{{ '/assets/img/mascot.svg' | relative_url }}" alt="" width="72" height="72">
      <span class="brand-text">CFSO <small>Chief Family Security Officer</small></span>
    </a>
    <nav aria-label="Main">
      <ul class="nav-list">
        <li><a href="{{ '/' | relative_url }}" {% if page.path == "index.md" %}aria-current="page"{% endif %}>Home</a></li>
        <li><a href="{{ '/roadmap/' | relative_url }}" {% if page.path == "roadmap/index.md" or page.collection == "lessons" %}aria-current="page"{% endif %}>Roadmap</a></li>
        <li><a href="{{ '/appendix/' | relative_url }}" {% if page.path == "appendix/index.md" or page.collection == "appendix" %}aria-current="page"{% endif %}>Appendix</a></li>
        <li><a href="{{ '/side-quests/' | relative_url }}" {% if page.path == "side-quests/index.md" %}aria-current="page"{% endif %}>Side quests</a></li>
        <li><a href="{{ '/parents/' | relative_url }}" {% if page.path == "parents.md" %}aria-current="page"{% endif %}>Parents</a></li>
        <li><a href="{{ '/about/' | relative_url }}" {% if page.path == "about.md" %}aria-current="page"{% endif %}>About</a></li>
      </ul>
    </nav>
  </header>
  <div class="wave" role="separator" aria-hidden="true"></div>
  <main id="main" tabindex="-1">
    {{ content }}
  </main>
  <div class="wave" role="separator" aria-hidden="true"></div>
  <footer class="site-footer">
    <p>CFSO is a public kids' blog. No accounts. No trackers. No payment cards on this site.</p>
    <nav aria-label="Footer">
      <ul class="nav-list">
        <li><a href="{{ '/parents/' | relative_url }}">Parent guide</a></li>
        <li><a href="{{ '/about/' | relative_url }}">About</a></li>
        <li><a href="{{ '/sitemap.xml' | relative_url }}">Sitemap</a></li>
        <li><a href="{{ '/feed/lessons.xml' | relative_url }}">Lesson feed</a></li>
      </ul>
    </nav>
  </footer>
</body>
</html>
EOF

cat <<'EOF' > _layouts/page.html
---
layout: default
---
<article class="page-card">
  <h1 class="tilt">{{ page.title }}</h1>
  <div class="page-body">
    {{ content }}
  </div>
</article>
EOF

cat <<'EOF' > _layouts/lesson.html
---
layout: default
---
{% comment %}
  Slot includes in the lesson body print marker divs. This layout lifts them
  into a fixed order. take-slot.html must stay an include, not a render,
  because render would hide the assign of steps_html.
  Optional front matter fallbacks if a marker is missing: goal, analogy,
  before, parent, wrong, learn_more, quiz_question, quiz_answer.
{% endcomment %}
{%- assign steps_html = content -%}
{%- include take-slot.html name="goal" -%}
{%- assign goal_html = slot_html -%}
{%- include take-slot.html name="analogy" -%}
{%- assign analogy_html = slot_html -%}
{%- include take-slot.html name="before" -%}
{%- assign before_html = slot_html -%}
{%- include take-slot.html name="parent" -%}
{%- assign parent_html = slot_html -%}
{%- include take-slot.html name="wrong" -%}
{%- assign wrong_html = slot_html -%}
{%- include take-slot.html name="learn" -%}
{%- assign learn_html = slot_html -%}
{%- include take-slot.html name="quiz-q" -%}
{%- assign quiz_q = slot_html -%}
{%- include take-slot.html name="quiz-a" -%}
{%- assign quiz_a = slot_html -%}
{%- if goal_html == blank and page.goal -%}
  {%- assign goal_html = page.goal | markdownify -%}
{%- endif -%}
{%- if analogy_html == blank and page.analogy -%}
  {%- assign analogy_html = page.analogy | markdownify -%}
{%- endif -%}
{%- if before_html == blank and page.before -%}
  {%- assign before_html = page.before | markdownify -%}
{%- endif -%}
{%- if parent_html == blank and page.parent -%}
  {%- assign parent_html = page.parent | markdownify -%}
{%- endif -%}
{%- if wrong_html == blank and page.wrong -%}
  {%- assign wrong_html = page.wrong | markdownify -%}
{%- endif -%}
{%- if learn_html == blank and page.learn_more -%}
  {%- assign learn_html = page.learn_more | markdownify -%}
{%- endif -%}
{%- if quiz_q == blank and page.quiz_question -%}
  {%- assign quiz_q = page.quiz_question | markdownify -%}
{%- endif -%}
{%- if quiz_a == blank and page.quiz_answer -%}
  {%- assign quiz_a = page.quiz_answer | markdownify -%}
{%- endif -%}
{%- assign pct = 0 -%}
{%- if page.part -%}
  {%- assign part_bits = page.part | split: " of " -%}
  {%- assign part_x = part_bits[0] | plus: 0 -%}
  {%- assign part_y = part_bits[1] | plus: 0 -%}
  {%- if part_y > 0 -%}
    {%- assign pct = part_x | times: 100 | divided_by: part_y -%}
  {%- endif -%}
{%- endif -%}
<article class="lesson">
  <p class="lesson-kicker">Arc {{ page.arc }} · Lesson {{ page.number }}</p>
  <h1 class="tilt">{{ page.title }}</h1>
  {% if page.part %}
  <p class="meta-line">Part {{ page.part }}</p>
  <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{{ pct }}" aria-label="Part {{ page.part }}">
    <span class="progress-fill" style="width: {{ pct }}%"></span>
  </div>
  {% endif %}
  {% if page.summary %}
  {% include mascot.html text=page.summary %}
  {% endif %}

  <section id="goal">
    <h2 class="tilt"><span aria-hidden="true">🎯</span> Goal</h2>
    {% if goal_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include goal.html text="..." %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ goal_html }}
    {% endif %}
  </section>

  <section id="time-and-cost">
    <h2 class="tilt"><span aria-hidden="true">⏳</span> Time and Cost</h2>
    <div class="box box-cost">
      <p><strong>Time:</strong> {{ page.time | default: "Not set" | escape }}</p>
      <p><strong>Cost:</strong> {{ page.cost | default: "Not set" | escape }}</p>
      {% if page.last_checked %}
      <p><strong>Last checked:</strong> <time datetime="{{ page.last_checked | escape }}">{{ page.last_checked | escape }}</time></p>
      {% endif %}
    </div>
  </section>

  <section id="analogy">
    <h2 class="tilt"><span aria-hidden="true">🌈</span> Analogy</h2>
    {% if analogy_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include analogy.html text="..." %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ analogy_html }}
    {% endif %}
  </section>

  <section id="before-you-start">
    <h2 class="tilt"><span aria-hidden="true">🧰</span> Before You Start</h2>
    {% if before_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include before.html text="..." %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ before_html }}
    {% endif %}
  </section>

  <section id="steps">
    <h2 class="tilt"><span aria-hidden="true">👣</span> Steps</h2>
    <div class="steps-body">
      {{ steps_html }}
    </div>
  </section>

  <section id="parent-box" class="box box-parent">
    <h2 class="tilt"><span aria-hidden="true">🛟</span> Parent Box</h2>
    {% if parent_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include parentbox.html text="..." %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ parent_html }}
    {% endif %}
  </section>

  <section id="what-could-go-wrong" class="box box-warning">
    <h2 class="tilt"><span aria-hidden="true">⚡</span> What Could Go Wrong</h2>
    {% if wrong_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include wrong.html text="..." %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ wrong_html }}
    {% endif %}
  </section>

  <section id="rank">
    <h2 class="tilt"><span aria-hidden="true">🏅</span> Rank Badge</h2>
    {% include badge.html rank=page.rank %}
    <p>Cadet is the start. Officer means a bigger choice, still with a parent beside you. Chief is the top rank on this blog.</p>
  </section>

  <section id="learn-more">
    <h2 class="tilt"><span aria-hidden="true">📚</span> Learn More</h2>
    {% if learn_html == blank %}
    <p class="empty-note">This section is empty. Add {% raw %}{% include learnmore.html text="..." path1="/parents/" label1="Parent guide" %}{% endraw %} on its own line, at column 0.</p>
    {% else %}
    {{ learn_html }}
    {% endif %}
  </section>

  {% if quiz_q != blank %}
  <section id="quick-check" class="box box-checkpoint">
    <h2 class="tilt"><span aria-hidden="true">✅</span> Quick check</h2>
    <details>
      <summary>{{ quiz_q | strip_html | strip }}</summary>
      {{ quiz_a }}
    </details>
  </section>
  {% endif %}
</article>
EOF

cat <<'EOF' > _layouts/appendix.html
---
layout: default
---
<article class="page-card">
  <p class="lesson-kicker">Appendix</p>
  <h1 class="tilt" id="{{ page.slug }}">{{ page.title | escape }}</h1>
  <p class="meta-line"><a href="{{ '/appendix/' | relative_url }}#{{ page.slug }}">On the alphabetical list</a></p>
  <h2>In one sentence</h2>
  <p>{{ page.definition | escape }}</p>
  <h2>Analogy</h2>
  <p>{{ page.analogy | escape }}</p>
  <h2>Used in</h2>
  {% if page.used_in %}
  <ul>
    {% for item in page.used_in %}
    <li><a href="{{ item.path | relative_url }}">{{ item.label | escape }}</a></li>
    {% endfor %}
  </ul>
  {% else %}
  <p>No lesson points here yet.</p>
  {% endif %}
  <h2>Learn more</h2>
  {% if page.wikipedia contains "https://en.wikipedia.org/" %}
  <p><a href="{{ page.wikipedia }}">Learn more on Wikipedia</a> <span class="visually-hidden">(leaves this site)</span></p>
  {% else %}
  <p>Add a full https://en.wikipedia.org/wiki/... link in this term's front matter.</p>
  {% endif %}
  <p class="grownup-note">Wikipedia is written for grown-ups, so ask a parent if it gets hard.</p>
  {% assign extra = content | strip %}
  {% if extra != "" %}
  <h2>Extra notes</h2>
  {{ content }}
  {% endif %}
</article>
EOF

cat <<'EOF' > _includes/take-slot.html
{% comment %}
  Called only from _layouts/lesson.html. Pulls one marker div out of steps_html
  and leaves the inner HTML in slot_html. Uses include-scope assigns.
  Marker format must match the div written by the slot includes:
  <div class="cfso-slot" data-slot="NAME"> ... </div>
  The inner HTML must not contain a </div>.
{% endcomment %}
{%- assign marker = '<div class="cfso-slot" data-slot="' | append: include.name | append: '">' -%}
{%- assign bits = steps_html | split: marker -%}
{%- assign bit_count = bits | size -%}
{%- if bit_count > 1 -%}
{%- assign tail = bits[1] | split: '</div>' -%}
{%- assign slot_html = tail[0] -%}
{%- assign block = marker | append: slot_html | append: '</div>' -%}
{%- assign steps_html = steps_html | replace: block, '' -%}
{%- else -%}
{%- assign slot_html = '' -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/goal.html
{%- if include.text -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="goal">
{{ include.text | markdownify | strip }}
</div>
{%- else -%}
<section class="slot-inline">
<h2 class="tilt"><span aria-hidden="true">🎯</span> Goal</h2>
{{ include.text | markdownify }}
</section>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/analogy.html
{%- if include.text -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="analogy">
{{ include.text | markdownify | strip }}
</div>
{%- else -%}
<section class="slot-inline">
<h2 class="tilt"><span aria-hidden="true">🌈</span> Analogy</h2>
{{ include.text | markdownify }}
</section>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/before.html
{%- if include.text -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="before">
{{ include.text | markdownify | strip }}
</div>
{%- else -%}
<section class="slot-inline">
<h2 class="tilt"><span aria-hidden="true">🧰</span> Before You Start</h2>
{{ include.text | markdownify }}
</section>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/parentbox.html
{%- if include.text -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="parent">
{{ include.text | markdownify | strip }}
</div>
{%- else -%}
<aside class="box box-parent">
<h2 class="tilt"><span aria-hidden="true">🛟</span> Parent Box</h2>
{{ include.text | markdownify }}
</aside>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/wrong.html
{%- if include.text -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="wrong">
{{ include.text | markdownify | strip }}
</div>
{%- else -%}
<aside class="box box-warning">
<h2 class="tilt"><span aria-hidden="true">⚡</span> What Could Go Wrong</h2>
{{ include.text | markdownify }}
</aside>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/learnmore.html
{%- capture lm -%}
{%- if include.text -%}
{{ include.text | markdownify }}
{%- endif -%}
{%- if include.path1 or include.path2 or include.path3 -%}
<ul>
{%- if include.path1 -%}
<li><a href="{{ include.path1 | relative_url }}">{{ include.label1 | default: include.path1 | escape }}</a></li>
{%- endif -%}
{%- if include.path2 -%}
<li><a href="{{ include.path2 | relative_url }}">{{ include.label2 | default: include.path2 | escape }}</a></li>
{%- endif -%}
{%- if include.path3 -%}
<li><a href="{{ include.path3 | relative_url }}">{{ include.label3 | default: include.path3 | escape }}</a></li>
{%- endif -%}
</ul>
{%- endif -%}
{%- endcapture -%}
{%- assign lm = lm | strip -%}
{%- if lm != "" -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="learn">
{{ lm }}
</div>
{%- else -%}
<section class="slot-inline">
<h2 class="tilt"><span aria-hidden="true">📚</span> Learn More</h2>
{{ lm }}
</section>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/quiz.html
{%- if include.question -%}
{%- if page.layout == "lesson" -%}
<div class="cfso-slot" data-slot="quiz-q">
{{ include.question | markdownify | strip }}
</div>
<div class="cfso-slot" data-slot="quiz-a">
{{ include.answer | markdownify | strip }}
</div>
{%- else -%}
<aside class="box box-checkpoint">
<h2 class="tilt"><span aria-hidden="true">✅</span> Quick check</h2>
<details>
<summary>{{ include.question | escape }}</summary>
{{ include.answer | markdownify }}
</details>
</aside>
{%- endif -%}
{%- endif -%}
EOF

cat <<'EOF' > _includes/term.html
{%- assign term_key = include.t | downcase | strip -%}
{%- assign term_mark = "|" | append: term_key | append: "|" -%}
{%- if terms_seen contains term_mark -%}
{{ include.t | escape }}
{%- else -%}
{%- assign terms_seen = terms_seen | append: term_mark -%}
{%- assign term_matches = site.appendix | where: "slug", term_key -%}
{%- assign term_found = term_matches | first -%}
{%- comment -%}
  term_found.url already includes the site baseurl. Do not pass it through relative_url.
{%- endcomment -%}
{%- if term_found -%}
{%- assign term_href = term_found.url -%}
{%- else -%}
{%- assign term_href = "/appendix/" | append: term_key | append: "/" | relative_url -%}
{%- endif -%}
<a class="term" href="{{ term_href }}">{{ include.t | escape }} <span aria-hidden="true">📖</span><span class="visually-hidden"> (see the appendix)</span></a>
{%- endif -%}
EOF

cat <<'EOF' > _includes/cost-warning.html
{%- assign cost_msg = include.text | default: "A cloud server can start charging a card when a free limit runs out. Never type a payment card unless a parent is beside you and says yes. This blog never asks for a card." -%}
<aside class="box box-warning" role="note">
  <p><strong>Cloud cost warning</strong></p>
  <p>{{ cost_msg | escape }}</p>
</aside>
EOF

cat <<'EOF' > _includes/cheapest-first.html
<h3>Cheapest first</h3>
<p>Look at the choices in this order. Stop at the first one a parent agrees can do the job. Example prices are placeholders. Replace them with real EUR amounts before you publish.</p>
<div class="option-grid">
  <article class="option-card">
    <h3><span class="option-num">1</span> Old computer or laptop</h3>
    <p>A machine the family already owns, that can stay at home.</p>
    <p class="cost-line">Cost: 0 EUR if you already have one. It must not be the only place the family's photos or schoolwork live. Back those up first.</p>
  </article>
  <article class="option-card">
    <h3><span class="option-num">2</span> Raspberry Pi</h3>
    <p>A small new board, often the cheapest computer you can buy. A parent adds a power supply and a case.</p>
    <p class="cost-line">Cost: example only, replace before you publish. Check today's shelf price in EUR, plus the power supply and case.</p>
  </article>
  <article class="option-card">
    <h3><span class="option-num">3</span> Free VPS</h3>
    <p>A computer that lives in a provider's building. A parent creates the account. The computer is not in your house.</p>
    <p class="cost-line">Cost: 0 EUR only while you stay inside that provider's free limit. A free plan can turn into a bill.</p>
  </article>
  <article class="option-card option-paid">
    <h3><span class="option-num">4</span> Paid VPS</h3>
    <p>The last choice. A parent rents a computer by the month after the first three choices do not fit.</p>
    <p class="cost-line">Cost: example only, replace before you publish. Budget a few EUR to tens of EUR each month, then write the real price here.</p>
    {% include cost-warning.html %}
  </article>
</div>
EOF

cat <<'EOF' > _includes/badge.html
{%- assign rank_name = include.rank | default: "Cadet" -%}
{%- assign rank_slug = rank_name | downcase -%}
{%- if rank_slug == "cadet" or rank_slug == "officer" or rank_slug == "chief" -%}
<span class="badge badge-{{ rank_slug }}">
  <img src="{{ '/assets/img/badge-' | append: rank_slug | append: '.svg' | relative_url }}" alt="" width="40" height="40">
  <span>{{ rank_name | escape }}</span>
</span>
{%- else -%}
<span class="badge">{{ rank_name | escape }}</span>
{%- endif -%}
EOF

cat <<'EOF' > _includes/hardware-fit.html
<section class="card hardware-fit">
  <h3>Hardware fit{% if include.software %}: {{ include.software | escape }}{% endif %}</h3>
  <ul>
    <li><strong>Memory:</strong> {{ include.ram | default: "not set" | escape }}</li>
    <li><strong>Disk:</strong> {{ include.disk | default: "not set" | escape }}</li>
    <li><strong>Processor:</strong> {{ include.cpu | default: "not set" | escape }}</li>
  </ul>
  <p>This card does not look at your computer. It shows the numbers the author typed. A parent checks the real price in EUR, and the project's own page, before anyone buys a part.</p>
</section>
EOF

cat <<'EOF' > _includes/mascot.html
<div class="mascot-line">
  <img src="{{ '/assets/img/mascot.svg' | relative_url }}" width="96" height="96" alt="{{ include.alt | default: '' | escape }}">
  <p class="speech">{{ include.text | escape }}</p>
</div>
EOF

cat <<'EOF' > assets/img/mascot.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img">
  <title>Shield robot</title>
  <path d="M64 6 L112 26 V70 C112 98 90 116 64 124 C38 116 16 98 16 70 V26 Z" fill="#ff8ab4" stroke="#1c1233" stroke-width="5" stroke-linejoin="round"/>
  <rect x="34" y="42" width="60" height="46" rx="14" fill="#fff6d4" stroke="#1c1233" stroke-width="4"/>
  <circle cx="52" cy="62" r="7" fill="#1c1233"/>
  <circle cx="76" cy="62" r="7" fill="#1c1233"/>
  <circle cx="54" cy="60" r="2.5" fill="#fff"/>
  <circle cx="78" cy="60" r="2.5" fill="#fff"/>
  <path d="M50 76 Q64 88 78 76" fill="none" stroke="#1c1233" stroke-width="4" stroke-linecap="round"/>
  <line x1="64" y1="42" x2="64" y2="24" stroke="#1c1233" stroke-width="4" stroke-linecap="round"/>
  <circle cx="64" cy="18" r="7" fill="#ffe56a" stroke="#1c1233" stroke-width="3"/>
  <path d="M64 96 l8 10 h-16 z" fill="#7a3ff2" stroke="#1c1233" stroke-width="3" stroke-linejoin="round"/>
</svg>
EOF

cat <<'EOF' > assets/img/badge-cadet.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img">
  <title>Cadet badge</title>
  <circle cx="32" cy="32" r="28" fill="#d7f3ff" stroke="#04263a" stroke-width="4"/>
  <path d="M32 12 L36 26 H50 L39 34 L43 48 L32 40 L21 48 L25 34 L14 26 H28 Z" fill="#2c6bed" stroke="#04263a" stroke-width="2" stroke-linejoin="round"/>
</svg>
EOF

cat <<'EOF' > assets/img/badge-officer.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img">
  <title>Officer badge</title>
  <path d="M32 4 L58 16 V36 C58 50 46 58 32 62 C18 58 6 50 6 36 V16 Z" fill="#ffe0b8" stroke="#3d2200" stroke-width="4" stroke-linejoin="round"/>
  <path d="M16 28 H48" stroke="#3d2200" stroke-width="6" stroke-linecap="round"/>
  <path d="M20 40 H44" stroke="#c45c00" stroke-width="6" stroke-linecap="round"/>
</svg>
EOF

cat <<'EOF' > assets/img/badge-chief.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img">
  <title>Chief badge</title>
  <circle cx="32" cy="34" r="26" fill="#f0d6ff" stroke="#2c0a45" stroke-width="4"/>
  <path d="M10 28 L18 14 L26 26 L32 10 L38 26 L46 14 L54 28" fill="none" stroke="#7a3ff2" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="18" cy="14" r="3" fill="#ffe56a" stroke="#2c0a45" stroke-width="2"/>
  <circle cx="32" cy="10" r="3" fill="#ffe56a" stroke="#2c0a45" stroke-width="2"/>
  <circle cx="46" cy="14" r="3" fill="#ffe56a" stroke="#2c0a45" stroke-width="2"/>
</svg>
EOF

cat <<'EOF' > assets/css/style.css
/* CFSO styles. One file, no framework, no downloaded fonts.
   Colours are dark ink on light fills so body text can meet WCAG AA.
   If you change a colour, check the contrast again. This scaffold was
   not run through an automated contrast tool. */

:root {
  --ink: #1c1233;
  --ink-soft: #33284a;
  --paper: #fffdf8;
  --bg: #fff3e4;
  --line: #1c1233;
  --yellow: #ffe56a;
  --pink: #ff8ab4;
  --pink-deep: #ffd0e4;
  --focus: #062e8a;
  --cadet-bg: #d7f3ff;
  --cadet-ink: #04263a;
  --officer-bg: #ffe0b8;
  --officer-ink: #3d2200;
  --chief-bg: #f0d6ff;
  --chief-ink: #2c0a45;
  --parent-bg: #e5fff3;
  --parent-ink: #052216;
  --parent-line: #0c6a3e;
  --warn-bg: #ffd9d4;
  --warn-ink: #3f0a08;
  --warn-line: #9d1c1c;
  --cost-bg: #fff3b0;
  --cost-ink: #241c00;
  --cost-line: #7a5b00;
  --check-bg: #dfffe0;
  --check-ink: #04240c;
  --check-line: #1c7a32;
  --radius: 20px;
  --font: "Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive, sans-serif;
  color-scheme: light;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-size: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: var(--font);
  font-size: 1.1875rem;
  line-height: 1.6;
  background-color: var(--bg);
  background-image:
    radial-gradient(circle at 18px 18px, #ffe1ef 0 8px, transparent 9px),
    radial-gradient(circle at 90px 70px, #fff4c2 0 12px, transparent 13px);
  background-size: 140px 120px;
}

img {
  max-width: 100%;
  height: auto;
}

a {
  color: #123a8f;
}

a:hover {
  background: var(--yellow);
}

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.skip-link {
  position: absolute;
  left: 0.75rem;
  top: -5rem;
  z-index: 5;
  background: var(--yellow);
  color: var(--ink);
  border: 3px solid var(--line);
  border-radius: 16px;
  padding: 0.5rem 0.8rem;
  text-decoration: none;
}

.skip-link:focus {
  top: 0.75rem;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.site-header,
.site-footer,
main {
  width: min(60rem, calc(100% - 1.5rem));
  margin-left: auto;
  margin-right: auto;
}

.site-header {
  padding-top: 1.25rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--ink);
  text-decoration: none;
  margin-bottom: 0.75rem;
}

.brand-text {
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.1;
}

.brand-text small {
  display: block;
  font-size: 1.125rem;
  font-weight: 400;
}

.nav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-list a {
  display: inline-block;
  padding: 0.45rem 0.8rem;
  border: 3px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.nav-list a[aria-current="page"] {
  background: var(--yellow);
  box-shadow: 4px 4px 0 var(--line);
}

.wave {
  height: 18px;
  margin: 1rem auto;
  width: min(60rem, calc(100% - 1.5rem));
  background-image: radial-gradient(circle at 12px 18px, transparent 11px, var(--line) 12px, var(--line) 14px, var(--pink) 15px, var(--pink) 18px);
  background-size: 24px 18px;
  background-repeat: repeat-x;
}

main {
  background: var(--paper);
  border: 3px solid var(--line);
  border-radius: 28px;
  padding: 1.25rem 1.25rem 2rem;
  box-shadow: 0 10px 24px rgba(28, 18, 51, 0.08), 8px 8px 0 #ffb7d5;
}

.site-footer {
  padding: 0 0 2rem;
}

.site-footer p {
  margin-top: 0;
}

h1,
h2,
h3 {
  line-height: 1.25;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  margin-top: 0.2rem;
}

h2 {
  font-size: 1.7rem;
  margin-top: 1.4rem;
}

.tilt {
  display: inline-block;
  background: var(--yellow);
  color: var(--ink);
  border: 3px solid var(--line);
  border-radius: 16px;
  padding: 0.12em 0.5em;
  transform: rotate(-1.5deg);
}

.hero,
.page-card,
.lesson {
  display: block;
}

.mascot-line {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  margin: 1rem 0;
}

.speech {
  margin: 0;
  background: #fff;
  border: 3px solid var(--line);
  border-radius: 18px;
  padding: 0.8rem 1rem;
  box-shadow: 4px 4px 0 var(--pink);
}

.button-row,
.fact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1rem 0;
}

.button {
  display: inline-block;
  background: var(--yellow);
  color: var(--ink);
  border: 3px solid var(--line);
  border-radius: 16px;
  padding: 0.65rem 0.9rem;
  text-decoration: underline;
  text-underline-offset: 0.12em;
  font-weight: 700;
  box-shadow: 4px 4px 0 var(--line);
}

.card-grid,
.option-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1rem;
  margin: 1rem 0;
}

ul.card-grid,
ul.appendix-jump {
  list-style: none;
  padding: 0;
}

ul.appendix-jump {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.card,
.option-card,
.page-card,
.roadmap-arc {
  background: #fff;
  border: 3px solid var(--line);
  border-radius: var(--radius);
  padding: 1rem;
  box-shadow: 0 8px 0 rgba(28, 18, 51, 0.06), 6px 6px 0 #ffd0e4;
}

.card-link {
  display: block;
  color: var(--ink);
  text-decoration: none;
}

.card-link h3 {
  text-decoration: underline;
  text-underline-offset: 0.12em;
  margin-top: 0.4rem;
}

.sticker {
  background-image: linear-gradient(180deg, #fff 0%, #fff8ee 100%);
}

.lesson section {
  margin-top: 1.5rem;
}

.meta-line,
.lesson-kicker,
.empty-note,
.grownup-note {
  color: var(--ink-soft);
}

.progress {
  height: 1.5rem;
  border: 3px solid var(--line);
  border-radius: 999px;
  background: #fff;
  overflow: hidden;
  margin: 0.4rem 0 1rem;
}

.progress-fill {
  display: block;
  height: 100%;
  background: repeating-linear-gradient(45deg, #7dffa8, #7dffa8 10px, #c9ffd4 10px, #c9ffd4 20px);
  min-width: 0;
}

.box {
  border: 3px solid var(--line);
  border-radius: var(--radius);
  padding: 0.9rem 1rem;
  margin-top: 1rem;
}

.box-parent {
  background: var(--parent-bg);
  color: var(--parent-ink);
  border-color: var(--parent-line);
}

.box-warning {
  background: var(--warn-bg);
  color: var(--warn-ink);
  border-color: var(--warn-line);
}

.box-cost {
  background: var(--cost-bg);
  color: var(--cost-ink);
  border-color: var(--cost-line);
}

.box-checkpoint {
  background: var(--check-bg);
  color: var(--check-ink);
  border-color: var(--check-line);
}

.box h2,
.box .tilt {
  color: var(--ink);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 3px solid var(--line);
  border-radius: 999px;
  padding: 0.15rem 0.7rem 0.15rem 0.2rem;
  font-weight: 700;
  background: #fff;
}

.badge-cadet {
  background: var(--cadet-bg);
  color: var(--cadet-ink);
  border-color: var(--cadet-ink);
}

.badge-officer {
  background: var(--officer-bg);
  color: var(--officer-ink);
  border-color: var(--officer-ink);
}

.badge-chief {
  background: var(--chief-bg);
  color: var(--chief-ink);
  border-color: var(--chief-ink);
}

.term {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.option-num {
  display: inline-block;
  min-width: 1.6rem;
  margin-right: 0.3rem;
  text-align: center;
  background: var(--yellow);
  border: 3px solid var(--line);
  border-radius: 12px;
}

.option-paid {
  background: #fff4f2;
}

.cost-line {
  font-weight: 700;
}

.hardware-fit h3,
.option-card h3 {
  margin-top: 0;
}

details {
  background: #fff;
  border: 3px solid var(--check-line);
  border-radius: 16px;
  padding: 0.8rem 1rem;
}

summary {
  font-weight: 700;
  cursor: pointer;
}

code {
  font-family: ui-monospace, "Cascadia Code", "Segoe UI Mono", monospace;
  font-size: 0.95em;
  background: #fff3c4;
  border-radius: 8px;
  padding: 0.05em 0.3em;
}

.page-body a,
.steps-body a,
.roadmap-arc a {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

@media (max-width: 700px) {
  main {
    padding: 1rem;
    border-radius: 18px;
  }

  .mascot-line {
    flex-direction: column;
  }

  h1 {
    font-size: 2rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .mascot-line img {
    animation: cfso-bob 2.8s ease-in-out infinite;
  }

  @keyframes cfso-bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }
}

@media (forced-colors: active) {
  .card,
  .option-card,
  .box,
  .badge,
  main {
    box-shadow: none;
  }

  :focus-visible {
    outline: 3px solid CanvasText;
  }
}
EOF

cat <<'EOF' > index.md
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
  </div>
</div>

<h2 class="tilt">House facts</h2>
<ul class="card-grid">
  <li class="card sticker">Ages 12 and up. A parent can read it with a younger child.</li>
  <li class="card sticker">No accounts, no trackers, and no fonts loaded from another site.</li>
  <li class="card sticker">This is a public page. Do not type a password, a card, or your address into it.</li>
</ul>

<h2 class="tilt">Lessons on the shelf</h2>
<div class="card-grid">
  {% assign lesson_list = site.lessons | sort: "arc" %}
  {% for lesson in lesson_list %}
  <a class="card card-link sticker" href="{{ lesson.url }}">
    <p class="meta-line">Arc {{ lesson.arc }} · {{ lesson.time }}</p>
    <h3>{{ lesson.title }}</h3>
    <p>{{ lesson.summary }}</p>
    {% include badge.html rank=lesson.rank %}
  </a>
  {% endfor %}
</div>
EOF

cat <<'EOF' > roadmap/index.md
---
layout: page
title: "Roadmap"
description: "Six arcs for the CFSO family security blog, with the lessons that exist so far."
permalink: /roadmap/
---

<p>Six arcs. Some have lesson cards. The empty ones are still on the map so you can see where the blog is going. A parent walks with you when a lesson touches the router, a disk, or money.</p>

{% for arc_num in (1..6) %}
  {% if arc_num == 1 %}
    {% assign arc_title = "Mission and house rules" %}
    {% assign arc_blurb = "How a chief behaves before anyone changes a setting." %}
  {% elsif arc_num == 2 %}
    {% assign arc_title = "Passwords and accounts" %}
    {% assign arc_blurb = "Strong secrets, with a parent holding the master key. Lessons for this arc are not written yet." %}
  {% elsif arc_num == 3 %}
    {% assign arc_title = "Backups you can hold" %}
    {% assign arc_blurb = "The 3-2-1 rule for photos and schoolwork." %}
  {% elsif arc_num == 4 %}
    {% assign arc_title = "The home network" %}
    {% assign arc_blurb = "Router, DNS, and firewall, in plain words. Lessons for this arc are not written yet." %}
  {% elsif arc_num == 5 %}
    {% assign arc_title = "A private path and a free server" %}
    {% assign arc_blurb = "WireGuard and a free VPS come later, with a parent. Lessons for this arc are not written yet." %}
  {% else %}
    {% assign arc_title = "The family shield" %}
    {% assign arc_blurb = "Pick the cheapest computer first. A tiny practice desk for alerts comes after that." %}
  {% endif %}
  {% assign arc_lessons = site.lessons | where: "arc", arc_num %}
  {% assign arc_lessons = arc_lessons | sort: "number" %}
  <section class="roadmap-arc" id="arc-{{ arc_num }}">
    <h2 class="tilt">Arc {{ arc_num }}: {{ arc_title }}</h2>
    <p>{{ arc_blurb }}</p>
    {% assign arc_count = arc_lessons | size %}
    {% if arc_count == 0 %}
      <p class="empty-note">No lesson cards in this arc yet.</p>
    {% else %}
      <div class="card-grid">
        {% for lesson in arc_lessons %}
        <a class="card card-link sticker" href="{{ lesson.url }}">
          <p class="meta-line">Lesson {{ lesson.number }} · {{ lesson.part }} · {{ lesson.time }}</p>
          <h3>{{ lesson.title }}</h3>
          <p>{{ lesson.summary }}</p>
          <p class="cost-line">{{ lesson.cost }}</p>
          {% include badge.html rank=lesson.rank %}
        </a>
        {% endfor %}
      </div>
    {% endif %}
  </section>
{% endfor %}
EOF

cat <<'EOF' > appendix/index.md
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
EOF

cat <<'EOF' > side-quests/index.md
---
layout: page
title: "Side quests"
description: "Optional family projects: a Linux USB with Ventoy, and a hardware check."
permalink: /side-quests/
---

<p>Side quests are optional. They use your hands. A parent is the co-pilot for both, because a wrong click can erase a disk.</p>

<section id="ventoy">
  <h2 class="tilt">Ventoy Linux install</h2>
  <p>Ventoy is a tool that turns a USB stick into a menu of Linux installers. You copy a Linux file onto the stick. This page does not list commands that erase disks. A parent uses the official Ventoy window and stops if the wrong drive is selected.</p>
  <aside class="box box-parent">
    <h3>Parent Box</h3>
    <p>You download the files. You read the drive name and the size out loud. The child watches and does not click the last button. A payment card stays in your wallet.</p>
  </aside>
  <h3>Before you start</h3>
  <ul>
    <li>Pick a USB stick you can erase. Say its size out loud.</li>
    <li>Unplug extra disks if you can, so only the stick and the main computer are attached.</li>
    <li>A parent finds the official Ventoy website by searching the project name and checking the result, then downloads it.</li>
    <li>A parent downloads a Linux disk image from that Linux project's own site, not from a random mirror a stranger posted.</li>
  </ul>
  <h3>Steps, with a parent driving</h3>
  <ol>
    <li>Close other programs. Open the official Ventoy program.</li>
    <li>In its device list, find the USB stick by name and size. If you are not sure, stop.</li>
    <li>Let the program prepare that stick. This erases what is on the stick.</li>
    <li>Copy the Linux file onto the stick the way you copy any other file. Follow the labels in the official window.</li>
    <li>Restart the computer. A parent opens the boot menu and chooses the USB stick, not the family's main disk.</li>
    <li>If the screen offers to install onto a disk, stop and ask which disk is which. Leaving the try-out without installing is a fine ending.</li>
  </ol>
  <aside class="box box-warning">
    <h3>What Could Go Wrong</h3>
    <p>The stick you meant is not the disk that gets erased. A parent reads the device name and the size before the last click. Nobody installs onto the disk that holds the only copy of the family photos.</p>
  </aside>
  {% include hardware-fit.html software="a Linux try-out from a USB stick" ram="4 GB is a comfortable example" disk="a USB stick of 8 GB or larger that you can erase" cpu="a 64-bit processor" %}
</section>

<section id="hardware">
  <h2 class="tilt">Hardware check</h2>
  <p>Before a lesson says a computer is big enough, a parent reads three numbers from the computer itself. This page cannot see your machine.</p>
  <ol>
    <li>A parent opens the computer's settings and looks for a page named About, Device information, or System.</li>
    <li>Read the memory, the free disk space, and the processor name.</li>
    <li>Compare those numbers with the card in the lesson. If the computer is smaller than the card, pick a different machine or stop.</li>
    <li>Write the three numbers on paper. Do not post them on this public blog.</li>
  </ol>
  {% include hardware-fit.html software="a small home helper, example only" ram="512 MB example, re-check the project's page" disk="4 GB free example" cpu="1 core example" %}
  {% assign shield_matches = site.lessons | where: "slug", "family-shield" %}
  {% assign shield = shield_matches | first %}
  {% if shield %}
  <p>The lesson that uses this check is <a href="{{ shield.url }}">{{ shield.title }}</a>.</p>
  {% endif %}
  {% include cost-warning.html text="A new USB stick, a board, or a server can cost money. A parent pays in EUR. A free download can sit next to a paid button. Do not type a card." %}
</section>
EOF

cat <<'EOF' > about.md
---
layout: page
title: "About"
description: "What the CFSO blog is, who it is for, and what it refuses to load."
permalink: /about/
---

<p><strong>CFSO</strong> means Chief Family Security Officer. It is a small blog for kids who are 12 or older, written in plain English. You do not need to know IT words before you start. The hard words sit in the <a href="{{ '/appendix/' | relative_url }}">appendix</a>, and the first time a lesson uses one it carries a book icon.</p>

<p>The map has six arcs: house rules, passwords, backups, the home network, a private path with a free server, and a family shield. The <a href="{{ '/roadmap/' | relative_url }}">roadmap</a> shows which lessons exist today.</p>

<p>The site is a public page at <a href="{{ site.url }}{{ site.baseurl }}/">{{ site.url }}{{ site.baseurl }}/</a>. It has no accounts and no comment box. It does not load analytics, ad scripts, or fonts from another server. The letters you see come from fonts already on your computer.</p>

<p>A parent is the co-pilot. Read the <a href="{{ '/parents/' | relative_url }}">parent guide</a> before a lesson that touches a router, a disk, or money.</p>
EOF

cat <<'EOF' > parents.md
---
layout: page
title: "Parent guide"
description: "The co-pilot rule, the break-glass envelope, and who may approve a payment card."
permalink: /parents/
---

<p>This blog is for a child of 12 or older and a parent together. The child can read. You approve anything that changes the house, spends money, or could lock the family out. The pages are public. Do not let anyone type a home address, a school name, a password, a recovery code, or a real network address into them.</p>

<h2 id="co-pilot">The co-pilot rule</h2>
<aside class="box box-parent">
  <p>The child reads and points. You sit in the chair when a step changes the router, installs a program, erases a disk, creates an account, or shows a price. You type secrets. The child does not inherit your password "just for a minute."</p>
</aside>
<ul>
  <li>Router, Wi-Fi, DNS, and firewall changes are co-pilot work.</li>
  <li>USB tools that can erase a disk are co-pilot work. The side quest about Ventoy says this again.</li>
  <li>If a page feels confusing, you stop. Nothing here is an emergency.</li>
</ul>

<h2 id="break-glass">The break-glass envelope</h2>
<p>A break-glass envelope is a paper envelope you seal and keep. You open it only when the family is locked out and the usual way back in has failed. It stays in the house, not in a photo, not in this repository, and not in a chat.</p>
<p>You write the emergency secrets by hand. This website will not show a sample password, a sample recovery code, or a sample key, because those get copied. The paper can hold things only you should know, such as the router admin password, where the spare backup disk lives, and which email address can reset an account.</p>
<p>Tell your child the envelope exists and who may open it. Do not ask them to memorise what is inside.</p>

<h2 id="payment-cards">Payment cards</h2>
<aside class="box box-warning">
  <p>A child does not type a payment card, even for a plan that says free. Free limits run out, and a saved card can be charged. You approve every amount in EUR, including a USB stick or a small computer board. If a page on this blog ever asks for a card, close it. The real pages do not.</p>
</aside>
<p>Cloud servers and "free" virtual machines belong in the same rule. The lesson <em>Build Your Family Shield</em> lists cheaper choices first and puts a cost warning on the paid server card.</p>

<h2>What you can skim before a lesson</h2>
<ul>
  <li>The rank badge: Cadet, Officer, or Chief. A higher rank still needs you in the room.</li>
  <li>The cost line. It should say the amount in EUR, or 0 EUR when nothing is bought.</li>
  <li>The parent box and the "what could go wrong" box inside the lesson.</li>
  <li>The <code>last_checked</code> date. If it is old, re-read the steps before you follow them.</li>
</ul>
EOF

cat <<'EOF' > 404.html
---
layout: page
title: "This page wandered off"
description: "That address is not on the CFSO blog."
permalink: /404.html
sitemap: false
---

{% include mascot.html text="I looked under the shield. That page is not here. The roadmap still is." alt="Shield robot mascot shrugging" %}
<p><a class="button" href="{{ '/' | relative_url }}">Back to the home page</a></p>
<p><a href="{{ '/roadmap/' | relative_url }}">Or open the roadmap</a></p>
EOF

cat <<'EOF' > _lessons/_TEMPLATE.md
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
# Cadet, Officer, or Chief.
rank: "Cadet"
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
EOF

cat <<'EOF' > _appendix/_TEMPLATE.md
---
# Copy this file to _appendix/the-word.md (no leading underscore).
# The filename becomes the URL: /appendix/the-word/
# Jekyll skips filenames that start with "_". published: false is a second lock.
layout: appendix
title: "Term"
definition: "One sentence a 12-year-old can read aloud."
analogy: "The comparison the lesson uses."
wikipedia: "https://en.wikipedia.org/wiki/Example"
used_in:
  - label: "Lesson title"
    path: "/lessons/lesson-file-name/"
published: false
---

{% comment %}
The layout prints the definition, the analogy, the Used in list, the
"Learn more on Wikipedia" link, and this note on every term page:
Wikipedia is written for grown-ups, so ask a parent if it gets hard.
Extra paragraphs in this body show up under Extra notes. You can leave the
body as this comment.
{% endcomment %}
EOF

cat <<'EOF' > _lessons/welcome-chief.md
---
layout: lesson
title: "Welcome, Chief: Your Mission, Your Rules"
description: "Learn the family rules before you change a single setting."
summary: "Learn the family rules before you change a single setting."
date: 2026-12-09
arc: 1
number: 1
part: "1 of 1"
rank: "Cadet"
time: "20 minutes"
cost: "0 EUR"
last_checked: "2026-12-09"
---

You are the chief of a small fort, and the first job is to learn the gate rules.

{% include goal.html text="Know the house rules so you can help without locking the family out or spending money." %}

{% include analogy.html text="The family is a small fort. The rules are the gate. A chief who opens the gate alone can let trouble in, or lock everyone inside." %}

{% include before.html text="A parent is in the room. You have a pencil and paper. You are not logged in to the router, and there is no payment card on the table." %}

{% include parentbox.html text="Co-pilot rule: you read and point, and a parent types secrets and approves any card. The break-glass envelope stays on paper with a parent. Read the parent guide before any later lesson that changes a device." %}

{% include wrong.html text="Changing the Wi-Fi name as a joke, photographing a recovery code, or typing a real password into a note on this public blog." %}

{% include quiz.html question="Who is allowed to approve a payment card?" answer="A parent. A kid does not type the card, even when the page says the trial is free." %}

{% include learnmore.html text="Two pages on this site come next." path1="/parents/" label1="Parent guide" path2="/roadmap/" label2="Roadmap" path3="/appendix/" label3="Appendix" %}

1. Say the mission out loud: look after the family's photos, schoolwork, and messages, and keep the house online.
2. The co-pilot rule means a parent sits with you for router changes, new accounts, installs, and anything with a price in EUR. This lesson costs 0 EUR because you only read and talk.
3. Physical security counts too. Lock the screen when you stand up. Do not leave a laptop in a bag at a club or in a car. A door lock and a screen lock are the same kind of idea.
4. You will meet a {% include term.html t="firewall" %} later as one kind of gate. You will not configure one today.
5. Words with a book icon open the appendix the first time you see them. The next time, the word is plain.
6. Open the roadmap and notice which arcs still have no cards. Those lessons are not a secret club. They are just not written yet.
EOF

cat <<'EOF' > _lessons/backups-3-2-1.md
---
layout: lesson
title: "Backups: The 3-2-1 Rule for Families"
description: "Three copies, two kinds of storage, and one copy that does not live in the same bag."
summary: "Keep family photos and schoolwork safe with three copies, two kinds of storage, and one copy somewhere else."
date: 2026-12-09
arc: 3
number: 1
part: "1 of 1"
rank: "Cadet"
time: "30 minutes"
cost: "0 EUR to start if you already have a spare disk. A new disk costs money a parent approves."
last_checked: "2026-12-09"
---

A broken laptop should not be the only place the family photos live.

{% include goal.html text="Make a spare copy of one important folder, and be able to open a file from that spare copy." %}

{% include analogy.html text="Three copies of a treasure map: one in your pocket, one in a different kind of bag, and one at a grandparent's house." %}

{% include before.html text="A parent picks one folder, such as photos or schoolwork. You do not copy passwords into a document. The spare disk, if you have one, is on the table and it is allowed to be used." %}

{% include parentbox.html text="A parent chooses where the far-away copy lives. A cloud account belongs to the parent. If a new disk has a price, the parent approves the EUR amount before anyone pays." %}

{% include wrong.html text="The laptop is the only copy. The spare disk rides in the same bag as the laptop. A photo of a password is treated as a backup. The spare copy is never opened, so nobody knows it is damaged." %}

{% include quiz.html question="What does the 1 in 3-2-1 mean?" answer="One copy is kept somewhere else, not in the same bag and not in the same room if you can help it." %}

{% include learnmore.html text="The appendix entry uses the same idea as this lesson." path1="/appendix/backup/" label1="Appendix: backup" path2="/parents/" label2="Parent guide" %}

The 3-2-1 rule is a family habit, not a product you must buy.

1. **3 copies.** The folder on the computer is copy one. A {% include term.html t="backup" %} is another copy of those same files. You want three copies in total, counting the original.
2. **2 kinds of storage.** The computer's own disk is one kind. A separate disk, or a parent's account on a different service, is the second kind. Two folders on the same laptop are still one kind.
3. **1 copy somewhere else.** If the house bag is lost, a copy that was in that bag is lost too. A parent keeps one copy at another trusted place, or on a service the parent controls.
4. Copy the chosen folder. Then open one file from the spare copy and check that the picture or the document really opens.
5. Write today's date on a sticker on the spare disk. That date is your last_checked for the copy. This practice run can cost 0 EUR.
6. Making a {% include term.html t="backup" %} of passwords by photographing them is not the spare you want. A parent keeps secrets in a password manager or in the paper envelope, not in the photo folder.
EOF

cat <<'EOF' > _lessons/family-shield.md
---
layout: lesson
title: "Build Your Family Shield"
description: "Choose the cheapest computer that could later run a small family helper, before anyone pays for a server."
summary: "Pick the cheapest computer for a future family helper, and leave accounts and cards with a parent."
date: 2026-12-09
arc: 6
number: 1
part: "1 of 1"
rank: "Officer"
time: "45 minutes"
cost: "Starts at 0 EUR if you use an old computer. A new board or a server can cost money. See the four cards in the steps."
last_checked: "2026-12-09"
---

The shield is a computer you might use later. This lesson only picks it. It does not turn it on.

{% include goal.html text="Choose the cheapest machine that could later run a small family helper, and write down why, with a parent." %}

{% include analogy.html text="A shield is not the whole castle. It is one piece you can hold. Start with the shield the family already owns." %}

{% include before.html text="A parent is the co-pilot. No payment card is on the table. You are choosing, not buying, and you are not changing the router." %}

{% include parentbox.html text="You own every account. You approve any price in EUR. A free server account can ask for a card later, so you are the person who signs up, or you decide not to. The child does not open ports or paste a key into a chat." %}

{% include wrong.html text="Signing up with a card the child can see. Picking a paid server first because it looks fast. Changing the house DNS before you have a way back. Pasting a real WireGuard key into this public blog." %}

{% include quiz.html question="Which option do you look at first?" answer="An old computer or laptop the family already has, if it can stay at home and it is not the only copy of the family files." %}

{% include learnmore.html text="Read the words this lesson uses, then the parent rules." path1="/appendix/router/" label1="Router" path2="/appendix/dns/" label2="DNS" path3="/parents/" label3="Parent guide" %}

A family shield, on this blog, is a small computer that stays in the house. Later arcs may use it for a DNS helper such as Pi-hole, or for practice reading a pretend alert. Those installs are not in this lesson. WireGuard, the private-path tool, is a later arc too. A WireGuard key is a secret a parent keeps. It does not belong in a lesson file.

1. Walk through the cards below with a parent. Stop at the first choice that can do the job.
2. The box that joins your house to the internet is a {% include term.html t="router" %}. You are not logging in to it today.
3. Phones and laptops at home share a {% include term.html t="subnet" %}. Think of it as the street those devices live on. You do not need to renumber that street.
4. A {% include term.html t="DNS" %} helper answers name questions for the house. A parent decides later whether a {% include term.html t="DNS" %} helper is worth turning on.
5. A {% include term.html t="firewall" %} is the guest list for network traffic. Changing it is co-pilot work for another day.

{% include cheapest-first.html %}

{% include hardware-fit.html software="a small DNS helper, example numbers only" ram="512 MB example, re-check the project's page" disk="4 GB free example" cpu="1 core example" %}

6. If you chose an old computer, a parent confirms it is not holding the only copy of the photos. The backup lesson comes first if that is unclear.
7. Write the choice on paper: which option, the EUR cost (0 EUR is allowed), and the date. That paper is your last_checked note.
8. Pretend alert, for practice only: "A practice computer wanted to open a website." Your move is to tell a parent and stop. You do not block the whole house yourself.
EOF

cat <<'EOF' > _appendix/backup.md
---
layout: appendix
title: "Backup"
definition: "An extra copy of files, kept so a broken computer does not erase the only copy."
analogy: "A spare key you keep somewhere else, so one lost key does not lock you out."
wikipedia: "https://en.wikipedia.org/wiki/Backup"
used_in:
  - label: "Backups: The 3-2-1 Rule for Families"
    path: "/lessons/backups-3-2-1/"
---
EOF

cat <<'EOF' > _appendix/dns.md
---
layout: appendix
title: "DNS"
definition: "The helper that turns a site name into the address a computer can use."
analogy: "A phone book that turns a person's name into a number you can call."
wikipedia: "https://en.wikipedia.org/wiki/Domain_Name_System"
used_in:
  - label: "Build Your Family Shield"
    path: "/lessons/family-shield/"
---
EOF

cat <<'EOF' > _appendix/firewall.md
---
layout: appendix
title: "Firewall"
definition: "A rule-checker that allows some network traffic and blocks the rest."
analogy: "A bouncer at the door who checks the guest list before anyone comes in."
wikipedia: "https://en.wikipedia.org/wiki/Firewall_%28computing%29"
used_in:
  - label: "Welcome, Chief: Your Mission, Your Rules"
    path: "/lessons/welcome-chief/"
  - label: "Build Your Family Shield"
    path: "/lessons/family-shield/"
---
EOF

cat <<'EOF' > _appendix/router.md
---
layout: appendix
title: "Router"
definition: "The box that connects your home to the internet and passes messages to the right device."
analogy: "A post office at the front door that sends each letter to the right room."
wikipedia: "https://en.wikipedia.org/wiki/Router_%28computing%29"
used_in:
  - label: "Build Your Family Shield"
    path: "/lessons/family-shield/"
---
EOF

cat <<'EOF' > _appendix/subnet.md
---
layout: appendix
title: "Subnet"
definition: "A group of addresses that belong together on one network."
analogy: "The street your house is on. Houses on the same street can talk with a shorter walk."
wikipedia: "https://en.wikipedia.org/wiki/Subnetwork"
used_in:
  - label: "Build Your Family Shield"
    path: "/lessons/family-shield/"
---
EOF

cat <<'EOF' > README.md
# CFSO: Chief Family Security Officer

A public kids' blog for ages 12 and up. It teaches family security in plain English: passwords, backups, physical security, network basics, Pi-hole, WireGuard, a free VPS, a tiny practice SOC, and how to read an alert with a parent. The sample lessons cover the mission rules, the 3-2-1 backup rule, and how to pick the cheapest computer first.

The GitHub repository is https://github.com/%%USERNAME%%/%%REPO%%.
The live site is %%SITE_URL%%/.

No paid services, no analytics, no third-party scripts, and no fonts downloaded from a CDN. The type is a stack of fonts the reader's computer already has.

## Run it locally

You need Ruby 2.7 or newer. Ruby 3 is a good fit. Jekyll 4 on Ruby 3 needs the `webrick` gem, which is already in the Gemfile.

```bash
bundle install
bundle exec jekyll serve
```

Open the address the command prints. `baseurl` is empty because the public site is a custom domain at the root, so the local home page is at that address with no extra path.

`bundle exec jekyll build` writes the finished site into `_site/`.

This Gemfile installs Jekyll 4 for that local command. The GitHub Actions workflow uses `actions/jekyll-build-pages`, which builds with the `github-pages` gem (Jekyll 3.10) and only warns if this Gemfile asks for Jekyll 4. The templates are written so both can build them.

## Turn on GitHub Pages

1. Push the repository to GitHub on the `main` branch. The workflow file is `.github/workflows/pages.yml`.
2. Open **Settings > Pages > Build and deployment**.
3. Set **Source** to **GitHub Actions** (not "Deploy from a branch").
4. Push to `main`, or run the workflow by hand from the Actions tab (`workflow_dispatch`).
5. Under **Settings > Pages > Custom domain**, enter `cfso.online`. The repo file `CNAME` already contains that hostname. Point the domain's DNS at GitHub Pages using GitHub's current custom-domain instructions. This script does not set DNS records.

Reminder: `baseurl` in `_config.yml` must be `/REPO` for a project site and `""` for a user site. A custom domain on a project repo also uses `""`, which is what `BASEURL` writes for cfso.online. `actions/configure-pages` does not replace it.

## Add a lesson

1. Copy `_lessons/_TEMPLATE.md` to `_lessons/short-name.md`. Drop the leading underscore. The filename becomes `/lessons/short-name/`.
2. Fill the front matter: `title`, `arc` (1–6), `number`, `part` (like `1 of 1`), `rank` (`Cadet`, `Officer`, or `Chief`), `time`, `cost` in EUR, `last_checked`, and `summary`.
3. Set `date` so the lesson feed can sort, and `description` so the SEO tag has a sentence. Delete `published: false` if you copied it.
4. Put each section include on its own line at column 0. The layout places them in this order: Goal, Time and Cost, Analogy, Before You Start, Steps, Parent Box, What Could Go Wrong, Rank Badge, Learn More. The Markdown outside the includes is the Steps section.
5. Includes you can call from the body: `goal.html`, `analogy.html`, `before.html`, `parentbox.html`, `wrong.html`, `quiz.html`, `learnmore.html`. Inside the steps, you can also call `term.html`, `cheapest-first.html`, `cost-warning.html`, `hardware-fit.html`, `mascot.html`, and `badge.html`.
6. Link a new word on first use: `{% include term.html t="subnet" %}`. The `t` value matches the appendix filename. A later include of the same word prints the word with no book icon.

## Add an appendix term

1. Copy `_appendix/_TEMPLATE.md` to `_appendix/the-word.md` with no leading underscore.
2. Set `title`, a one-line `definition`, an `analogy`, a `wikipedia` URL on `https://en.wikipedia.org/`, and a `used_in` list of lesson labels and paths.
3. The appendix index lists terms by title, A to Z, with an anchor for each slug (`#subnet`). Each term page adds the Wikipedia link and the note that Wikipedia is written for grown-ups.
4. The layout prints that grown-up note for you. You do not paste it into every file.

## Pre-publish checklist

- Cost is written in EUR, including `0 EUR` when nothing is bought.
- If the lesson buys or rents a computer or a server, the steps include the cheapest-first cards, in this order: old computer or laptop, Raspberry Pi, free VPS, paid VPS. The paid card shows the cloud cost warning.
- New jargon links to the appendix on first use.
- The parent box is filled in.
- What Could Go Wrong is filled in.
- The rank badge is Cadet, Officer, or Chief.
- `last_checked` is a date you actually re-read the lesson on.

Do not put secrets, real IP addresses, payment cards, API keys, or recovery codes in a lesson. Use placeholders, and keep the break-glass notes on paper.
EOF

# GitHub Pages reads this file to bind the custom domain. Hostname only, no scheme.
cat <<'EOF' > CNAME
%%SITE_HOST%%
EOF

export USERNAME REPO BASEURL SITE_URL SITE_HOST

python3 - <<'PY'
import os
from pathlib import Path
replacements = {
    "%%USERNAME%%": os.environ["USERNAME"],
    "%%REPO%%": os.environ["REPO"],
    "%%BASEURL%%": os.environ["BASEURL"],
    "%%SITE_URL%%": os.environ["SITE_URL"],
    "%%SITE_HOST%%": os.environ["SITE_HOST"],
}
for name in ("_config.yml", "README.md", "CNAME"):
    path = Path(name)
    text = path.read_text(encoding="utf-8")
    for old, new in replacements.items():
        text = text.replace(old, new)
    path.write_text(text, encoding="utf-8")
PY

python3 - <<'PY'
import os, sys
from pathlib import Path

root = Path(".")
script = Path(os.environ.get("SCRIPT_NAME", "create-cfso-site.sh")).name
# SCRIPT_NAME may be unset; skip files that still contain the sed tokens only
# inside this generator. The generator is not in the tree under its own name
# when it lives outside the folder. Scan the scaffold anyway.

needles = {
    "_layouts/lesson.html": [
        "Goal",
        "Time and Cost",
        "Analogy",
        "Before You Start",
        "Steps",
        "Parent Box",
        "What Could Go Wrong",
        "Rank Badge",
        "Learn More",
    ],
    "_layouts/default.html": ["lang=\"en\"", "viewport", "{% seo %}", "skip-link"],
    "_config.yml": ["jekyll-feed", "jekyll-seo-tag", "jekyll-sitemap", "theme: null"],
    ".github/workflows/pages.yml": [
        "actions/checkout@v4",
        "actions/configure-pages@v5",
        "actions/jekyll-build-pages@v1",
        "actions/upload-pages-artifact@v3",
        "actions/deploy-pages@v5",
        "contents: read",
        "pages: write",
        "id-token: write",
        "workflow_dispatch",
    ],
    "_layouts/appendix.html": [
        "Wikipedia is written for grown-ups, so ask a parent if it gets hard.",
        "Learn more on Wikipedia",
    ],
    "parents.md": ["co-pilot", "break-glass", "payment card"],
}
missing = []
for path, parts in needles.items():
    text = Path(path).read_text(encoding="utf-8")
    for part in parts:
        if part not in text:
            missing.append(f"{path} missing {part!r}")

includes = [
    "goal.html", "analogy.html", "before.html", "parentbox.html", "wrong.html",
    "quiz.html", "learnmore.html", "term.html", "cost-warning.html",
    "cheapest-first.html", "badge.html", "hardware-fit.html", "mascot.html",
    "take-slot.html",
]
for name in includes:
    if not Path("_includes", name).is_file():
        missing.append(f"missing include {name}")

order_src = Path("_includes/cheapest-first.html").read_text(encoding="utf-8")
names = ["Old computer or laptop", "Raspberry Pi", "Free VPS", "Paid VPS"]
positions = [order_src.find(name) for name in names]
if any(pos < 0 for pos in positions) or positions != sorted(positions):
    missing.append(f"cheapest-first order is wrong: {list(zip(names, positions))}")
if "cost-warning.html" not in order_src:
    missing.append("paid VPS card does not include cost-warning.html")

shield = Path("_lessons/family-shield.md").read_text(encoding="utf-8")
if "cheapest-first.html" not in shield:
    missing.append("family shield lesson is missing cheapest-first")

config = Path("_config.yml").read_text(encoding="utf-8")
if "%%USERNAME%%" in config or "%%REPO%%" in config or "%%BASEURL%%" in config or "%%SITE_URL%%" in config:
    missing.append("tokens remain in _config.yml")
if os.environ["SITE_URL"] not in config:
    missing.append("SITE_URL missing from _config.yml")
if 'baseurl: ""' not in config:
    missing.append('baseurl is not empty')
cname = Path("CNAME").read_text(encoding="utf-8").strip()
if cname != os.environ["SITE_HOST"]:
    missing.append(f"CNAME is {cname!r}, expected {os.environ['SITE_HOST']!r}")
reminder = 'baseurl must be "/REPO" for a project site and "" for a user site.'
if reminder not in config:
    missing.append("baseurl reminder missing from _config.yml")

# Slot markers in includes must match take-slot's pattern.
for slot, filename in {
    "goal": "goal.html",
    "analogy": "analogy.html",
    "before": "before.html",
    "parent": "parentbox.html",
    "wrong": "wrong.html",
    "learn": "learnmore.html",
    "quiz-q": "quiz.html",
    "quiz-a": "quiz.html",
}.items():
    body = Path("_includes", filename).read_text(encoding="utf-8")
    marker = f'data-slot="{slot}"'
    if marker not in body:
        missing.append(f"{filename} missing {marker}")

banned = ("<script", "fonts.googleapis", "googletagmanager", "google-analytics", "cdn.jsdelivr")
for path in root.rglob("*"):
    if not path.is_file():
        continue
    if path.suffix.lower() not in {".html", ".md", ".css", ".yml", ".svg"}:
        continue
    text = path.read_text(encoding="utf-8", errors="replace").lower()
    for word in banned:
        if word in text:
            missing.append(f"{path} contains {word}")

if missing:
    print("\n".join(missing), file=sys.stderr)
    sys.exit(1)
print("Scaffold self-check passed.")
PY

cat <<EOF

CFSO scaffold is in this folder.
Next steps:
1. Open _config.yml and confirm url is ${SITE_URL} and baseurl is empty. CNAME should contain ${SITE_HOST}.
2. Install gems with: bundle install
3. Preview with: bundle exec jekyll serve
4. Open the address Jekyll prints. baseurl is empty, so the home page is at that root.
5. Push the main branch, set Settings > Pages > Source to GitHub Actions, and set the custom domain to ${SITE_HOST}.
6. Read README.md and the pre-publish checklist before a lesson goes public.

The Actions build uses jekyll-build-pages (Jekyll 3.10 via the github-pages gem).
Local preview uses the Jekyll 4 Gemfile. A warning in the Actions log about the
Gemfile is expected; the templates are written for both.
EOF
