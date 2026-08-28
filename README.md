# Segment cache shell-poisoning repro (Next 16.3.3)

Soft navigation renders the wrong page: prefetched sibling routes of
`/item/[...slug]` overwrite one param-blind shell cache entry, and a click on
`/item/alpha` renders whichever sibling was prefetched last.

## Steps

```bash
npm install
npm run build && npm run start   # :3199
```

Open http://localhost:3199/ in a **fresh browser profile**, wait ~3s for the
prefetches, then click **alpha**.

- **Actual:** URL is `/item/alpha`, but `<h1>` and `<title>` say `Item delta`
  (or `charlie` — the last-prefetched sibling). No prefetch response carries
  `x-nextjs-postponed`.
- **Expected:** `Item alpha`.

## Control

Comment out `htmlLimitedBots: /.*/` in `next.config.js`, rebuild, repeat:
every prefetch response now carries `x-nextjs-postponed: 2` and the click is
always correct.
