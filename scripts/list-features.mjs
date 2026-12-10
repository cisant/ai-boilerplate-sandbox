#!/usr/bin/env node
// Lists the demands that went through the repository, one per folder of .sdd/features/, oldest
// first, so nobody has to list the folder by hand and skip template/.
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { FEATURES_DIR, MESSAGES } from './list-features.constants.mjs';
import { listFeatureLines } from './list-features.rules.mjs';

const featuresDir = join(resolve(process.argv[2] ?? '.'), ...FEATURES_DIR);

const folders = existsSync(featuresDir)
  ? readdirSync(featuresDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  : [];

const lines = listFeatureLines(folders);

if (lines.length === 0) {
  process.stdout.write(MESSAGES.empty);
  process.exit(0);
}
process.stdout.write(`${lines.join('\n')}\n`);
