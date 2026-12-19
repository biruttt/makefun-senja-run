// Senja Run — make.fun entry program (Node 22+, standard library only).
//
// Copies the static game (game/) and the screenshots (screenshots/) that sit
// next to this file into the output directory, then builds dossier.json
// there with the vendored makefun-game helper.
//
// Output directory: process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cp, mkdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function requireDirectory(path: string, label: string): Promise<void> {
  let info;
  try {
    info = await stat(path);
  } catch {
    throw new Error(`${label} directory is missing: ${path}`);
  }
  if (!info.isDirectory()) {
    throw new Error(`${label} path is not a directory: ${path}`);
  }
}

async function copyTree(source: string, destination: string): Promise<void> {
  await cp(source, destination, { recursive: true, force: true });
}

async function main(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  const gameSource = join(here, 'game');
  const shotsSource = join(here, 'screenshots');
  await requireDirectory(gameSource, 'game');
  await requireDirectory(shotsSource, 'screenshots');

  await mkdir(outDir, { recursive: true });
  await copyTree(gameSource, join(outDir, 'game'));
  await copyTree(shotsSource, join(outDir, 'screenshots'));

  const dossier = await buildDossier(outDir, CAPS);
  await writeFile(join(outDir, 'dossier.json'), dossier);
  console.log(`Senja Run: game, screenshots and dossier.json written to ${outDir}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Senja Run entry failed: ${message}`);
  process.exitCode = 1;
});
