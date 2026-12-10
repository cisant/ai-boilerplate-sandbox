import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { toFeatureLines } from './list-features.rules.mjs';

const LIST_FEATURES = join(dirname(fileURLToPath(import.meta.url)), 'list-features.mjs');

describe('toFeatureLines', () => {
  test('prints date and slug of each demand, oldest first', () => {
    const names = ['2026-12-10-list-features', '2025-01-31-first-demand', '2026-03-05-auth'];
    assert.deepEqual(toFeatureLines(names), [
      '2025-01-31  first-demand',
      '2026-03-05  auth',
      '2026-12-10  list-features',
    ]);
  });

  test('leaves out template and any name without the date prefix', () => {
    const names = [
      'template',
      'notes',
      '2026-12-10',
      '2026-1-10-short-month',
      '20261210-no-dashes',
      '2026-12-10-kept',
    ];
    assert.deepEqual(toFeatureLines(names), ['2026-12-10  kept']);
  });

  test('returns no line when there is no demand', () => {
    assert.deepEqual(toFeatureLines(['template']), []);
  });
});

describe('list-features.mjs', () => {
  let sandbox;
  const run = () => spawnSync(process.execPath, [LIST_FEATURES, sandbox], { encoding: 'utf8' });
  const features = () => join(sandbox, '.sdd', 'features');

  beforeEach(() => {
    sandbox = mkdtempSync(join(tmpdir(), 'list-features-'));
    mkdirSync(join(features(), 'template'), { recursive: true });
  });

  afterEach(() => {
    rmSync(sandbox, { recursive: true, force: true });
  });

  test('prints one line per demand folder, oldest first, ignoring files', () => {
    mkdirSync(join(features(), '2026-12-10-list-features'));
    mkdirSync(join(features(), '2025-06-01-older'));
    writeFileSync(join(features(), '2026-01-01-a-file.md'), '');
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, '2025-06-01  older\n2026-12-10  list-features\n');
  });

  test('says there is no demand and exits with 0 when only template exists', () => {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, 'Nenhuma demanda em .sdd/features/.\n');
  });
});
