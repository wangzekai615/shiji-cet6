# China Daily first-party feeds and article-list research

Checked 2026-12-28 from the English China Daily site. Network checks required ordinary HTTPS access (the sandbox initially reported an SSL error; the same public URLs succeeded with approved network access).

## RSS/Atom status

The old-looking RSS candidates are not live on the current site. These all returned HTTP 404: `https://www.chinadaily.com.cn/rss/china_rss.xml`, `/rss/world_rss.xml`, `/rss/business_rss.xml`, `/rss/culture_rss.xml`, `/rss/technology_rss.xml`, `/rss/tech_rss.xml`, `/rss/education_rss.xml`, `/rss/life_rss.xml`, and `/rss/lifestyle_rss.xml`. `https://www.chinadaily.com.cn/rss.html` returns HTTP 200 but is a soft 404 page whose body says “Sorry, the page you requested was not found”; it contains no feed links. `https://www.chinadaily.com.cn/robots.txt` also returned 404. Do not treat these as usable RSS/Atom feeds without a future re-check.

## Current official English section lists

These first-party index pages return HTTP 200 (`text/html; charset=UTF-8`) and are useful for education/culture/technology discovery:

* https://www.chinadaily.com.cn/world/
* https://www.chinadaily.com.cn/culture/
* https://www.chinadaily.com.cn/china/education
* https://www.chinadaily.com.cn/china/scitech

The index pages server-render article links and a displayed local time (`<h5>2026-12-31 19:36</h5>` style). They implement public pagination in inline JavaScript. For education, the script sets `MAX_PAGE_NO = 100` and requests `https://www.chinadaily.com.cn/china/education/more_2.html`, then `/more_3.html`, etc. A sample `more_2.html` response was HTTP 200, `text/html`, 9,937 bytes; it contains `<li>` items with title, article URL, image URL and time. Example: “A Chinese innovation grabs international attention in AI sphere” at `/a/202612/23/WS6b2b5eb0e4b03ebf851a3f93.html`, displayed `2026-12-23 13:39`.

## Official English search JSON API

The current search page https://newssearch.chinadaily.com.cn/en/search contains inline `SearchController` code. It sets `this.url = $AppContext + "rest/" + lang + "/search"` (with `lang = en`), page size 10, and sends `keywords`, `sort`, `page`, and `curType` as GET parameters. A directly callable request is:

```
GET https://newssearch.chinadaily.com.cn/rest/en/search?keywords=education&sort=dp&page=0&curType=story
```

Observed response: HTTP 200, `application/json; charset=UTF-8`, 115,428 bytes. Top-level fields are `content`, `facets`, `totalPages`, `totalElements`, `last`, `first`, `sort`, `numberOfElements`, `size`, and `number`. For this request: `size=10`, `number=0`, `totalElements=42461`, `totalPages=4247`, `content` count 10. `content[]` includes `id`, `inner_id`, `title`, `keywords`, `tags`, `source`, `url`, `created`, `publishTime` (Unix milliseconds), `updated`, `lastModified`, `authors`, `channelName`, `columnName`, `jsonUrl`, `highlightTitle`, `highlightContent`, and `pubDateStr` (human-readable local time), among others.

Sample first item: title `Lamu's rich culture charms tourists`; URL `https://www.chinadaily.com.cn/a/202701/01/WS6b370b0de4b03ebf851a588e.html`; source `China Daily`; `publishTime=1798769420000`; `created=null`; `updated=1798769421943`; `lastModified=1798769421943`; `pubDateStr="2027-01-01 10:10"`; `columnName="Around the World"`; `jsonUrl=https://www.chinadaily.com.cn/a/202701/01/WS6b370b0de4b03ebf851a588e.json`. The sort metadata for `sort=dp` is `_score DESC` then `publishTime DESC`; results are relevance-scored, so the endpoint should not be described as a strict chronological feed. An unlikely query (`zzzzunlikelyterm123`) returned `totalElements=0`, while `climate` returned 20,516, confirming that `keywords` is applied broadly (body/highlight matches can occur; the education query's first result highlighted “education” in article text).

The article `.json` sidecar is also public: e.g. `https://www.chinadaily.com.cn/a/202612/31/WS6b363e2de4b03ebf851a57af.json` returned HTTP 200, `application/json; charset=UTF-8` (5,048 bytes). Its top-level fields include `id`, `title`, `updated` (ISO UTC), `content`, `summary`, `url`, `publishTime`, `columnName`, `channelName`, `source`, `jsonUrl`, and access flags `payToReadFlag`, `loginToReadFlag`, and `thirdPartyFlag`. `properties` includes labels such as `Education` and corresponding `payToRead`, `loginToRead`, and `thirdParty` values (all `0` in this sample). This is a per-article representation, not a list feed.

## Article time metadata

The education article https://www.chinadaily.com.cn/a/202612/31/WS6b363e2de4b03ebf851a57af.html returned HTTP 200 (`text/html; charset=UTF-8`) and contains JSON-LD `datePublished: "2026-12-31T19:36:13+08:00"`, `dateModified: "2026-12-31T19:36:13+08:00"`, a `publishdate` meta tag (`2026-12-31`), and visible `Updated: 2026-12-31 19:36`. Prefer JSON-LD or API `publishTime`/`pubDateStr` over scraping display text when possible.

## Copyright/access restrictions

The homepage footer (also repeated on section pages) states: “All rights reserved. The content (including but not limited to text, photo, multimedia information, etc) published in this site belongs to China Daily Information Co (CDIC). Without written authorization from CDIC, such content shall not be republished or used in any form.” Therefore a client should keep links/titles/timestamps and avoid republishing article text or images unless CDIC authorization and applicable terms are obtained. These endpoints are public HTTP GETs but no license or rate-limit guarantee was found; use conservative request rates, cache responses, and preserve source URLs/attribution.
