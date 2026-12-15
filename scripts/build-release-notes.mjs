// Writes the feed the Bible Planner apps download, public/release-notes/<language>.json (every version of that
// language, newest first), from release-notes/<language>/<version>.json, the one place the notes are written.
//
// The feeds are not in git: `npm run build` (the deploy's build) and `npm run dev` write them first.
//
//   node scripts/build-release-notes.mjs           writes the feeds
//   node scripts/build-release-notes.mjs --check   only fails on a wrong file, writing nothing (CI)
//
// Plain Node with no dependencies: the apps' release runs the check from a checkout with nothing installed.
// docs/release-notes.md says what a version's file takes.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The paths below are the repository's, wherever the script is run from.
process.chdir(join(dirname(fileURLToPath(import.meta.url)), ".."));

const SOURCE_DIR = "release-notes";
const FEED_DIR = "public/release-notes";
// The languages the apps write their notes in (LANGS of scripts/release/release-notes.mjs in bible-planner-client).
// English is the reference the others are checked against.
const LANGS = ["en", "pt", "es"];
// The platforms a note names, in the order it lists them; "all" stands alone, for every one of them.
const PLATFORMS = ["android", "ios", "mac", "web"];
// A stable version, the only kind the apps' release sends. Why no leading zero: 2.01.0 and 2.1.0 would be two files
// of one version.
const VERSION = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

class NotesError extends Error {}
const fail = (file, message) => { throw new NotesError(`${file}: ${message}`); };

const versionKey = (name) => VERSION.exec(name).slice(1).map(Number);
const newestFirst = (a, b) => {
  const [x, y] = [versionKey(a), versionKey(b)];
  const at = x.findIndex((part, index) => part !== y[index]);
  return at < 0 ? 0 : y[at] - x[at];
};

const isDate = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
  // Why: Date.parse rolls an impossible date over (2026-02-31 is March 3) instead of failing.
  && !Number.isNaN(Date.parse(value)) && new Date(Date.parse(value)).toISOString().startsWith(value);

/** A version's file: the day it came out and its notes, each a text and the platforms it is for. */
function readVersion(file) {
  let release;
  try { release = JSON.parse(readFileSync(file, "utf8")); } catch (error) { fail(file, `not JSON: ${error.message}`); }
  const only = (value, keys, what) => {
    if (value === null || typeof value !== "object" || Array.isArray(value)) fail(file, `${what} is an object`);
    const other = Object.keys(value).find((key) => !keys.includes(key));
    // Why !== undefined: an empty key ("") is falsy, and would slip through into the feed.
    if (other !== undefined) fail(file, `${what} takes only ${keys.join(" and ")}, not ${other}`);
  };
  only(release, ["date", "notes"], "the file");
  if (!isDate(release.date)) fail(file, "date is YYYY-MM-DD");
  if (!Array.isArray(release.notes) || release.notes.length === 0) fail(file, "notes is a list with at least one note");
  release.notes.forEach((note, index) => {
    const what = `note ${index + 1}`;
    only(note, ["text", "platforms"], what);
    // Why: the apps draw a note as one plain line, so no control character (\n, \t, \v, \f, U+0085...) and no
    // Unicode line or paragraph separator.
    if (typeof note.text !== "string" || note.text.trim() === "" || note.text !== note.text.trim() || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(note.text)) {
      fail(file, `${what}'s text is one line, with no space around it`);
    }
    // Why: the apps draw the text as it is, so a tag or **bold** would show as written.
    if (/[<>`]|\*\*|__|\]\(/.test(note.text)) fail(file, `${what}'s text is plain, with no Markdown and no HTML`);
    const platforms = note.platforms;
    const choices = `["all"], or some of ${PLATFORMS.join(", ")}`;
    if (!Array.isArray(platforms) || platforms.length === 0) fail(file, `${what}'s platforms is a list: ${choices}`);
    // Why not platforms.join() === "all": join flattens, so [["all"]] would pass and reach the apps nested.
    if (platforms.length === 1 && platforms[0] === "all") return;
    const unknown = platforms.find((platform) => !PLATFORMS.includes(platform));
    if (unknown !== undefined) fail(file, `${what}'s platforms takes ${choices}, not ${JSON.stringify(unknown)}`);
    if (new Set(platforms).size !== platforms.length) fail(file, `${what} names a platform twice`);
    if (platforms.length === PLATFORMS.length) fail(file, `${what} names every platform: write ["all"]`);
    if (platforms.join() !== PLATFORMS.filter((platform) => platforms.includes(platform)).join()) {
      fail(file, `${what}'s platforms come in the order ${PLATFORMS.join(", ")}`);
    }
  });
  return release;
}

/** Every language's versions, newest first, each language checked against English's. */
function loadNotes() {
  // Why: a hidden file a system leaves (macOS's .DS_Store) isn't a misnamed language or version.
  const visible = (dir) => readdirSync(dir).filter((name) => !name.startsWith("."));
  // Why isDirectory: a file in a folder's place would pass statSync, then crash readdirSync with ENOTDIR and a stack
  // trace instead of naming the file.
  const isFolder = (path) => { try { return statSync(path).isDirectory(); } catch { return false; } };
  if (!isFolder(SOURCE_DIR)) fail(SOURCE_DIR, "the folder is missing");
  for (const name of visible(SOURCE_DIR)) {
    if (!LANGS.includes(name)) fail(`${SOURCE_DIR}/${name}`, `not a language of the release notes (${LANGS.join(", ")})`);
  }
  const notes = {};
  for (const lang of LANGS) {
    const dir = `${SOURCE_DIR}/${lang}`;
    if (!isFolder(dir)) fail(dir, "the folder is missing: every language has every version");
    notes[lang] = {};
    for (const name of visible(dir)) {
      const version = name.replace(/\.json$/, "");
      if (!name.endsWith(".json") || !VERSION.test(version)) fail(`${dir}/${name}`, "a version's file is <version>.json, as 2.16.0.json");
      notes[lang][version] = readVersion(`${dir}/${name}`);
    }
  }
  const versions = Object.keys(notes.en).sort(newestFirst);
  if (versions.length === 0) fail(`${SOURCE_DIR}/en`, "no version yet");
  for (const lang of LANGS) {
    const dir = `${SOURCE_DIR}/${lang}`;
    const extra = Object.keys(notes[lang]).find((version) => !versions.includes(version));
    if (extra) fail(`${dir}/${extra}.json`, "English has no such version");
    for (const version of versions) {
      const file = `${dir}/${version}.json`;
      const [release, english] = [notes[lang][version], notes.en[version]];
      if (!release) fail(file, "the file is missing: every language has every version");
      if (release.date !== english.date) fail(file, `date is ${release.date}, and ${english.date} in English`);
      if (release.notes.length !== english.notes.length) fail(file, `${release.notes.length} note(s) for ${english.notes.length} in English`);
      release.notes.forEach((note, index) => {
        const expected = english.notes[index].platforms.join(", ");
        if (note.platforms.join(", ") !== expected) fail(file, `note ${index + 1} is for ${note.platforms.join(", ")}, and for ${expected} in English`);
      });
    }
  }
  // Why beta: the apps hide a beta's notes from every other version, and every version here is a stable one.
  return LANGS.map((lang) => ({ lang, releases: versions.map((version) => ({ version, beta: false, ...notes[lang][version] })) }));
}

/** What the apps download: a language's versions, newest first. */
const feed = (releases) => `${JSON.stringify({ releases }, null, 2)}\n`;

function build(check) {
  const notes = loadNotes();
  if (check) {
    console.log(`Release notes are fine: ${notes[0].releases.length} versions in ${LANGS.join(", ")}`);
    return;
  }
  mkdirSync(FEED_DIR, { recursive: true });
  const feeds = notes.map(({ lang }) => `${lang}.json`);
  for (const { lang, releases } of notes) writeFileSync(`${FEED_DIR}/${lang}.json`, feed(releases));
  // Why: a feed nobody writes anymore would still be served, and read by an app.
  for (const name of readdirSync(FEED_DIR)) if (!feeds.includes(name)) rmSync(`${FEED_DIR}/${name}`, { recursive: true, force: true });
  console.log(`Wrote ${notes.length} feeds in ${FEED_DIR}/ (${notes[0].releases.length} versions)`);
}

try {
  const args = process.argv.slice(2);
  // Why: a mistyped --check would write the feeds and report success where only a check was asked for.
  if (args.some((arg) => arg !== "--check")) throw new NotesError("Usage: node scripts/build-release-notes.mjs [--check]");
  build(args.includes("--check"));
} catch (error) {
  if (!(error instanceof NotesError)) throw error;
  console.error(error.message);
  process.exit(1);
}
