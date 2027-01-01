# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Feed generator, page and workflow are built. Batch creation was done once by hand-driven browser; there is no script for it yet. `docs/findings-*.md` are the public editions of the report; `docs/report-*.md` and `CLAUDE.local.md` are local only and must not be committed or quoted.

## Goals

Tooling around the legacy event calendar at https://hs-franken.soka-gakkai.de (we do not control that site):

1. Report (for the IT department) on the site's shortcomings, with a modernization plan.
2. Generate ICS and RSS feeds from the event list, one per filter category plus one for the whole Hauptstelle.
3. GitHub repo with a scheduled Action that refreshes and publishes the feeds. Publish only once the site's responsible contact has approved it.
4. Batch event creation from the development machine via `/admin`. First case: the monthly Kosen Rufu Gongyo of Bezirk Brücke, on the first Sunday of each month.

## Privacy rules

- Event entries can contain personal data. Never commit, log or print raw event content; mask it when inspecting pages.
- Public feeds are reduced: date, time, category, a generic event type and a link to the original site. Free-text titles, places and descriptions stay out because they can contain personal data.
- Test fixtures must be synthetic. Scraped content belongs in `/data` (gitignored).
- Credentials live in `.env` (gitignored; see `.env.example`). Do not read or print it.

## Source site

- Access: `/list/` redirects to a terms page until it is accepted by a POST to `/` with `accept=yes`, the `csrfmiddlewaretoken` field and the cookies.
- Without a stored preference `/list/` redirects to `/select/`. On a fresh session pass the filters with `save=y`: `/list/?af=h-0-&fm=0-&co=d-&save=y`.
- `af` selects the category: `h-0-` is the whole Hauptstelle, `r-1-` and `r-2-` are regions, `z-1-` to `z-6-` are districts. Read the labels from `/select/`.
- List pages are sent with `max-age=7200`, so browsers can show a list up to two hours old. Bypass the cache when verifying changes.
- Events are server-rendered HTML; plain HTTP plus an HTML parser is enough for reading.
- Each date is an `<h3>` followed by sibling `div.frame` events, so carry the last date forward. Several events can share a date. The first date can have an extra leading word and a `<strong>` wrapper.
- In `div.frame > div.heading`: time is in `<strong>`, place in `<small>`, and the title is a bare text node between them. Details are in the sibling `div.content`, in varying markup.
- Label quirk: without `extra` text a district event is labelled `Bezirksaktivität <Bezirk>`; with it, `(Bereich <Bereich>)`. Bereich is filled either way, so clearing it does not help. Get the district from the `z-*` filters, not from the label. The existing Gongyo events stay as they are.
- The list has no event IDs and no end times, so feeds need derived stable UIDs and a default duration. Times are local (Europe/Berlin).

## Architecture

A plain HTML site with no build step for pages. The maintainer edits the HTML by hand, so keep it simple and readable; do not reintroduce templates, TypeScript or a framework.

- `public/`: hand-written pages, deployed as they are. They must work without JavaScript; `kalender.js` only adds the event list and filter from `feeds/events.json`.
- `scripts/build-feeds.js` writes `public/feeds/` (gitignored): `source.js` (fetch all nine filter views) → `parse.js` (raw events, personal data, memory only) → `reduce.js` (the privacy boundary) → `feeds.js` (ICS and RSS).
- Only the output of `reduceEvents` may be published. Its texts come from fixed lists; unknown titles become `Aktivität`. Never add raw fields to it or to log and error messages, since CI logs are public.
- An event's scope is derived from which filter views list it (`scopeOf`).
- Parsing errors must fail the run, so that the last good site stays online.
- `FEED_MODE` defaults to `demo` (invented events). In CI it is a repository variable, to be set to `live` only after the calendar's owner has approved. Going live also means updating the demo texts in `index.html` and `datenschutz.html`.
- `scripts/imprint.js` runs only in CI. It fills the `{{IMPRINT_*}}` placeholders from repository variables, or leaves out both legal pages if none are set. Never write contact details into the files.
- Navigation and footer are repeated in all four pages; change them together.
- Figures in `index.html` are a dated snapshot (1 January 2027). Do not update them without repeating the count.
- `.github/workflows/pages.yml` tests and deploys on every push to `main` and twice a day.

## Commands

- `npm test`: run all tests
- `node --test --test-name-pattern="UIDs" scripts/`: run a single test
- `npm start`: generate demo feeds and serve the site locally
- `npm run feeds:live`: generate feeds from the real calendar, for local checks only
