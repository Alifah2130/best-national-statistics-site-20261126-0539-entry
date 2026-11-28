// Statistik Indonesia — make.fun entrypoint (Node 22, standard library only).
//
// The site itself is plain static files in app/ (index.html, style.css,
// data.js, app.js): no build step, no network requests, nothing loaded
// from outside the folder. This program only hands it in: it copies app/
// and screenshots/ next to this file into the output directory and writes
// /output/dossier.json, the summary the judge reads, using the vendored
// make.fun helper. vendor/makefun-frontend.ts is the kit's copy, untouched.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then open out/dossier.json and serve out/app to look at the site.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's gates (reference/gate.json): at most 4
// screenshots of 256 KiB each, app/ at most 993 files and directories
// and 16 MiB in total. text_max_bytes shapes the dossier's text budget.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
