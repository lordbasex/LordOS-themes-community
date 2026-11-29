#!/usr/bin/env node
// build.mjs — the .zip of each community theme here, in the form LordOS's Settings → Appearance → Install from a File…
// takes: the theme's source only (never a built bundle), one folder at the top named after its id, a MANIFEST.json with
// every file's size and SHA-256, reproducible bytes. Made by lordos-theme-kit's own packager, which refuses a theme whose
// checks fail (the same static checks LordOS's lord-themec runs).
//
//   node tools/build.mjs [<theme folder> …]        every theme folder when none is named
//     → dist/<id>-<version>.zip and dist/<id>-<version>.zip.sha256
//
// Needs lordos-theme-kit (https://github.com/lordbasex/lordos-theme-kit): LORDOS_THEME_KIT=<its clone>, or a clone
// next to this one (../lordos-theme-kit). With LORDOS_SRC=<a LordOS checkout> the check also knows LordOS's own text keys.
// The screenshots/ folder is never packaged.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const kit = path.resolve(process.env.LORDOS_THEME_KIT || path.join(root, '..', 'lordos-theme-kit'));
const pkg = path.join(kit, 'scripts', 'package.mjs');
if (!fs.existsSync(pkg)) {
  console.error(`build: lordos-theme-kit not found at ${kit} (set LORDOS_THEME_KIT, or clone lordbasex/lordos-theme-kit next to this repository)`);
  process.exit(2);
}
const { packageTheme } = await import(pathToFileURL(pkg).href);
const { formatReport } = await import(pathToFileURL(path.join(kit, 'scripts', 'check.mjs')).href);

const isTheme = (d) => fs.existsSync(path.join(d, 'theme.json'));
const named = process.argv.slice(2);
const dirs = named.length ? named.map((d) => path.resolve(d))
  : fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.')).map((e) => path.join(root, e.name)).filter(isTheme).sort();
const out = path.join(root, 'dist');
let bad = 0;
for (const dir of dirs) {
  if (!isTheme(dir)) { console.error(`build: ${dir}: no theme.json`); bad++; continue; }
  const r = packageTheme(dir, { out });
  if (!r.ok) {
    console.log(formatReport(r.report, { color: process.stdout.isTTY }));
    console.error(`build: ${path.basename(dir)}: fix the check's errors first; nothing was written`);
    bad++;
    continue;
  }
  console.log(`${path.relative(root, r.file)}  ${r.manifest.files.length} files, ${r.size} bytes, sha256 ${r.sha256}`);
}
process.exit(bad ? 1 : 0);
