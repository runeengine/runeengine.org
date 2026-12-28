# runeengine.org

The home page of [Rune](https://github.com/runeengine/rune), at <https://runeengine.org>, in
English and [Japanese](https://runeengine.org/ja/). It is built with [Astro](https://astro.build)
and served as static files by Cloudflare Workers.

The guide at <https://docs.runeengine.org> is written in
[`book/`](https://github.com/runeengine/rune/tree/main/book) of `runeengine/rune`.

## Working on it

It needs Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

- `src/i18n`: the text, one file for each language. `npm run check` fails if one lacks something.
  In the sections of the page, text between backticks is code.
- `src/components/Home.astro`: the page, for every language.
- `public/_headers`: headers, which only `npm run build` followed by `npm run preview` apply. The
  Content-Security-Policy allows only scripts and style sheets served as files: extend it
  before adding images or fonts.

## Deploying

[`site.yml`](.github/workflows/site.yml) deploys every push to `main`. To set it up, in this order:

1. Make a Cloudflare API token that can edit Workers scripts in the account, and Workers routes
   in the zone `runeengine.org`.
2. In the repository's settings, make the environment `cloudflare`, for the branch `main` only,
   with that token as its secret `CLOUDFLARE_API_TOKEN`. GitHub creates a missing environment
   without restrictions, so make it before the next step.
3. Set the repository variable `CLOUDFLARE_ACCOUNT_ID`. Until then, deploying is skipped.
4. Run the workflow by hand, or push to `main`.

The first deployment adds the domain's DNS record, and fails if `runeengine.org` has one already.

`www.runeengine.org` and plain HTTP lead to `https://runeengine.org`, by two things set by hand at
Cloudflare: the Redirect Rule `site_canonical`, and the proxied `AAAA` record of `www` to `100::`, an
address that discards what it is sent.
