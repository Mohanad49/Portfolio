---
version: 1
slug: "src-pages-open-source-astro"
primary_target: "src/pages/open-source.astro"
related_targets: ["src/data/open-source.ts","src/data/merged-pulls.json","src/components/stage/Upstream.astro","src/scripts/motion.ts"]
---

# Merged pull requests list, D-034 and D-038

Mode: Read. Primary target: src/pages/open-source.astro. Data: src/data/open-source.ts
for the ten with notes, src/data/merged-pulls.json for the whole record.

Audience: recruiters and hiring engineers who followed the homepage's Merged upstream
section and want the whole record. Job: see every merged pull request, what it changed,
and when, and open any of them.

Direction: an extension of the reading pages, not a new surface world. Back link, page
title at the page scale with the serif word, one lede, then ruled rows. Each row carries
the homepage's upstream line complete (rule down the left edge, branch merged at the
name, number lit) so the page reads as the rest of that section. Rows travel in like the
archive rows; nothing waits behind them because they hold links.

Since D-038 the page has two parts. Ten rows as above, in the order the owner would point to
them. Then the whole record by project: smaller, denser, in two columns where there is room,
each pull request under its GitHub title, with a link to the current search on GitHub.

Constraints: merged pull requests only; the homepage features the first three of the ten and
quotes the count rounded down to a hundred; no artwork until concepts are selected; no navigation
entry. Every line traces to its pull request in docs/evidence.md.
