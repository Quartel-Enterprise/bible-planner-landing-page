# Release notes

The site serves what each version of the Bible Planner apps changed, as a JSON feed the apps download for their
"Release notes" screen. Feed only: the site has no page for it.

- **Written in** `release-notes/<language>/<version>.json`, one file per version and language (`en`, `pt`, `es`).
- **Served at** `https://bibleplanner.app/release-notes/<language>.json`, one feed per language with every version,
  newest first. [`scripts/build-release-notes.mjs`](../scripts/build-release-notes.mjs) writes them into
  `public/release-notes/` (not in git) at the start of `npm run build` and `npm run dev`.

The apps' side (who reads the feed and how, the fragments a release folds) is in
[`docs/release-notes.md` of bible-planner-client](https://github.com/Quartel-Enterprise/bible-planner-client/blob/main/docs/release-notes.md).

## A version's file

`release-notes/en/2.16.0.json`:

```json
{
  "date": "2026-12-04",
  "notes": [
    { "text": "You can now listen to a chapter while you read it.", "platforms": ["all"] },
    { "text": "The share sheet opens again.", "platforms": ["ios", "mac"] }
  ]
}
```

- **The file's name** is the stable version, `X.Y.Z`. Betas have no file: a beta build reads the notes it bundles.
- **`date`**: the day the version was released, `YYYY-MM-DD`.
- **`notes`**: at least one, in the order new, improved, fixed.
- **`text`**: one plain line in the file's language, with no Markdown and no HTML: the apps draw it as it is.
- **`platforms`**: `["all"]`, or some of `android`, `ios`, `mac` and `web`, in that order; never all four, which is
  `["all"]`. An app shows a note when it names `all` or the app's own platform.
- Nothing else: an unknown key fails the check.

Every language has every version, with the same `date`, the same number of notes and the same `platforms` per note
as English. A folder under `release-notes/` that isn't one of the three languages fails the check, and makes the
apps' release refuse to send.

## The feed

`/release-notes/en.json`:

```json
{
  "releases": [
    {
      "version": "2.16.0",
      "beta": false,
      "date": "2026-12-04",
      "notes": [{ "text": "You can now listen to a chapter while you read it.", "platforms": ["all"] }]
    }
  ]
}
```

Apps in people's hands read it for years, so it can gain keys but never lose or rename `releases`, `version`,
`notes`, `text` and `platforms`. `beta` is always `false`: the apps hide a `beta: true` release from every build but
that version's, and only stable versions are written here.

The site's Pages Function ([Hosting](hosting.md)) answers it with `Access-Control-Allow-Origin: *`, since the web app reads
it from another origin (`web.bibleplanner.app`), on the apex as on `www`, and doesn't answer `/release-notes/` with
the site's page as it does every other unknown path: a language with no feed is a real 404, which the apps read as
"no feed".

## How a release adds a version

Nobody writes a version by hand. The apps' stable release ends with a job
([`site-release-notes`](https://github.com/Quartel-Enterprise/bible-planner-client/blob/main/.github/workflows/site-release-notes.yml))
that, with a checkout of this repository:

1. Writes `release-notes/{en,pt,es}/<version>.json` from the notes its pull requests left. A version this repository
   already has, in any language, is left as it is.
2. Runs `node scripts/build-release-notes.mjs --check` here, with nothing installed: the script stays plain Node,
   with no dependencies.
3. Opens a pull request from `release-notes/<version>`, titled `chore: release notes of <version>`, and squash merges
   it at once with its own token (`SITE_RELEASE_NOTES_TOKEN`, a secret of bible-planner-client). That only works
   while `main` requires no check and no approval ([CI](ci.md#setup)).

The `deploy` workflow deploys the merge ([Hosting](hosting.md)), which puts the version in the feeds.

To correct a version's notes, edit its files here in a pull request, in every language. The apps' repository doesn't
get the correction back, and its release never overwrites a version that is here.

The versions up to 2.15.0 were written once from the files the apps bundled, with each version's tag date in São
Paulo's time.

## Checking

```bash
npm run check:release-notes
```

fails, naming the file, on anything above: a file that isn't JSON, a wrong date, a missing language or version, notes
that don't match English's. The `release-notes` workflow runs it on every pull request that touches the notes or the
script, and `npm run build` fails the same way.

## Adding a language

Add it to `LANGS` in the script, with a folder holding every version English has; the apps' repository adds it to
its own `LANGS` first, since its release writes the new versions.
