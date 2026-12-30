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

## Updating dependencies

[Dependabot](.github/dependabot.yml) opens weekly pull requests for the npm packages and the
actions. [`dependabot-review.yml`](.github/workflows/dependabot-review.yml) has Claude review each,
and post the review as a comment. Updates in the range of npm's `^` (1.2 to 1.3, 0.2.3 to 0.2.4) are
merged, **and so deployed**, once Claude approves and the required checks pass. Breaking ones wait
for a person.

It works as in `runeengine/rune`, which has
[the design](https://github.com/runeengine/rune/blob/main/docs/design/releasing.md#dependabot).
To set it up, in this order:

1. Make a ruleset for `main` that requires a pull request, and the checks `Build` and
   `Lint workflows`. Without required checks, nothing is merged automatically.
2. Make the environment `dependabot`, for the branch `main` only, without required reviewers.
   Give it the secrets `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) or `ANTHROPIC_API_KEY`,
   and `MERGE_APP_PRIVATE_KEY`, the key of a GitHub App that is installed on this repository and can
   read and write Contents, Pull requests and Workflows.
3. Allow the event `pull_request_target` for `dependabot-review.yml` alone (Settings, Actions,
   Policies). GitHub blocks it by default in public repositories.
4. Set the repository variable `MERGE_APP_CLIENT_ID` to the client ID of that App. Until then,
   reviewing and merging are skipped.

Turn on Dependabot alerts and security updates too (Settings, Advanced Security), to hear of
vulnerable packages between the weekly updates.

[`workflows.yml`](.github/workflows/workflows.yml) checks the workflows. Dependabot raises neither
its actionlint image nor its zizmor version: raise them by hand.
