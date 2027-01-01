# HS Franken Calendar: Findings and Modernization Proposal

**Status:** public edition, open for discussion  
**Date:** 1 January 2027  
**Prepared by:** District Leader, Bezirk Brücke  
**For:** everyone who wants to help improve the calendar

## Summary

The calendar at hs-franken.soka-gakkai.de does its main job: members can find activities, and district leaders can enter them. But it makes routine work slow, cannot be connected to digital calendars, and needs a fresh look at data protection and maintenance.

We ask for three decisions:

1. **Now:** review data protection, security and maintenance.
2. **Next:** approve a small set of improvements to the existing site, including calendar subscriptions.
3. **Then:** decide whether to upgrade the current application or replace it.

## How this was checked

We looked at the public pages, the HTML they return, and the event form as a district leader sees it, on 1 January 2027. We had no access to the server or source code and did no security testing. Points marked *(to confirm)* are conclusions from outside that IT can verify quickly.

## Findings

### 1. Data protection

Calendar entries can contain personal details. Which details are necessary, and who should be able to see them, should be agreed together with the data protection officer.

### 2. Security and maintenance

IT should review the software versions and security settings. Our detailed observations go directly to the people responsible and are not published here.

### 3. Errors visitors can see

- **Broken redirect.** `http://hs-franken.soka-gakkai.de/readfirst/` redirects to `https://hs-franken.soka-gakkai.dereadfirst/`, which does not exist. A slash is missing in the redirect rule, so links to individual pages fail without `https`.
- **Wrong activity label.** A district event without additional information is labelled "Bezirksaktivität Brücke". As soon as "Weitere Infos" is filled in, the label becomes "(Bereich Mittelfranken)" and the district is no longer named. All 51 events follow this pattern (25 with additional information, 26 without), so the cause is probably one line in the page template.
- **Delayed updates.** Browsers may keep a list for two hours, so a cancelled or moved meeting can still appear unchanged.

### 4. Entering and managing events

- **No repeating events.** A monthly meeting has to be entered 12 times a year.
- **No end time.** It has to be typed into the free text.
- **No clear way to delete or cancel.** In our experience there is no working delete function, and there is no "cancelled" status.
- **No draft or preview.** An entry is public once it is saved.
- **No links allowed** in the additional information, which is inconvenient for online meetings.
- **Confusing form guidance.** The hint for "Bereich" does not explain what to choose for a district event.

### 5. HTML structure

The list is readable on screen, but programs and assistive technology cannot interpret it well.

| Finding | Effect |
|---|---|
| Dates and times are plain text, with no `<time>` elements | Software has to guess dates from German text |
| Events are not grouped under their date | The link between day and event exists only visually |
| The event title has no element of its own | It cannot be selected or styled reliably |
| Events have no ID and no link | A single event cannot be shared, or tracked when it changes |
| No `<main>`, `<nav>`, `<article>` or list elements | Screen reader users cannot navigate efficiently |
| Expandable event headings are not buttons and cannot receive keyboard focus in the HTML we received | Details may be out of reach without a mouse *(to confirm)* |
| Heading levels are out of order (H1, H4, H3) | The page outline is misleading |
| Spacing is done with 86 line breaks and 51 empty elements | Harder to maintain and adapt to phones |
| No calendar feed, RSS or API found | Members cannot subscribe and must check the site by hand |

Example of a clearer structure, with invented data:

```html
<section aria-labelledby="d-2030-01-06">
  <h2 id="d-2030-01-06"><time datetime="2030-01-06">Sonntag, 6. Januar 2030</time></h2>
  <article id="event-123">
    <h3><a href="/events/123/">Beispielversammlung</a></h3>
    <p><time datetime="2030-01-06T11:00+01:00">11:00</time> bis
       <time datetime="2030-01-06T12:00+01:00">12:00 Uhr</time></p>
    <p>Bezirk Beispiel, Musterort</p>
  </article>
</section>
```

## Proposed plan

### Phase 1: Secure and repair

- Confirm the software versions in use, and who maintains them.
- Make a backup and test that it can be restored.
- Fix the HTTPS redirect and the label error, and shorten the two-hour cache.
- Carry out a security review.
- Agree what personal information may appear in entries, and remove what is not needed.

**Result:** the most urgent risks are reduced without visible change for members.

### Phase 2: Improve the existing site

- Add an end time, a "cancelled" status and repeating events.
- Give district leaders permission to delete or cancel their own district's events.
- Offer calendar subscriptions (ICS) and RSS for the Hauptstelle, each Bereich and each Bezirk. Public feeds would contain no names, addresses or contact details.
- Correct the HTML structure and check it with a keyboard and a screen reader.

**Result:** less work for district leaders, and members see changes in their own calendar.

### Phase 3: Put it on a lasting foundation

| Option | Advantages | Disadvantages |
|---|---|---|
| **A. Upgrade the current application** | Keeps the data, accounts and familiar forms | The effort depends on the existing code |
| **B. Rebuild on a current foundation** | Clean structure; data can be moved over | More work at the start; both systems run side by side for a time |
| **C. Use an existing calendar product** | Little software of our own to maintain | Less tailored; data protection and hosting must be reviewed |

**Recommendation:** decide after Phase 1, once IT has seen the source code.

## Support we can offer

- Describe requirements from a district leader's point of view, and test changes.
- Develop the prototype of the reduced calendar feeds further. It is online with invented events; real events will follow only after written approval.
- Bezirk Brücke can act as the pilot group.

## Questions that still need answers

1. Who maintains the server and the application today, and is the source code available?
2. Which versions are in use, and when were they last updated?
3. Is there a tested backup?
4. Has the data protection officer reviewed the calendar?
5. May we read the list automatically to produce reduced feeds?
6. Can district leaders be given delete rights for their own events?
7. Who can approve Phase 1, and what budget or volunteer time is available?
