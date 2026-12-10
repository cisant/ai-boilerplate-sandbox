#!/usr/bin/env node
// Lists the demands that went through the repository, one folder of .sdd/features/ each.
import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { FEATURES_DIR, MESSAGES } from './list-features.constants.mjs';
import { toFeatureLines } from './list-features.rules.mjs';

const root = resolve(process.argv[2] ?? '.');

const folders = readdirSync(join(root, FEATURES_DIR), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const lines = toFeatureLines(folders);

if (lines.length === 0) {
  process.stdout.write(MESSAGES.empty);
  process.exit(0);
}
process.stdout.write(`${lines.join('\n')}\n`);
