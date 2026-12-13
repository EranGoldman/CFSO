# CFSO: Chief Family Security Officer

A public kids' blog for ages 12 and up. A parent is the co-pilot. The main path is six arcs, in this order:

1. Become the CFSO. Passwords, a second lock, backups, the paper envelope, and a Cadet exam. 20 lessons. No new hardware.
2. The streets under the house. House numbers, streets, doors, and the phone book. 9 lessons.
3. Home defence. One helper computer, a filter, and a private tunnel. 13 lessons.
4. A free room far away. A free cloud computer, with a budget alarm first. 12 lessons.
5. A small night watch. Charts and one green check. 9 lessons.
6. A parrot that reads, and Incident Day. A local helper suggests, a human decides, then three practice drills and an exam briefing. 10 lessons.

Six side quests are optional and do not move Officer or Chief. The older sample lessons stay unpublished.

On GitHub Pages every published lesson is public, and ticks stay in the browser. The Docker build keeps Arc 1 public and serves arcs 2–6 to the whole family after a parent pays once. A logged-in parent picks a nickname, and ticks are stored for that nickname only.

The course price is EUR 35 for the first payment. That opens the full course to the whole family and includes the first real Aumint Academy certificate, which is issued after the final exam and covers about 90% of the CISSP certificate material. Each extra certificate for another nickname is another EUR 35. Aumint Academy needs the learner's real name and a real postal address; a parent provides them.

The GitHub repository is https://github.com/erangoldman/CSFO.
The live site is https://cfso.online/.

No paid services, no analytics, no third-party scripts, and no fonts downloaded from a CDN. Inter is self-hosted from `/fonts/` on cfso.online itself, so the page makes zero third-party requests for type.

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
