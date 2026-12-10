import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { listFeatureLines } from './list-features.rules.mjs';

const LIST_FEATURES = join(dirname(fileURLToPath(import.meta.url)), 'list-features.mjs');

describe('listFeatureLines', () => {
  test('formats each demand as "<date>  <slug>" in ascending date order', () => {
    assert.deepEqual(
      listFeatureLines(['2026-12-10-list-features', '2025-01-31-first', '2026-02-01-middle']),
      ['2025-01-31  first', '2026-02-01  middle', '2026-12-10  list-features'],
    );
  });

  test('leaves out template/ and names without the AAAA-MM-DD- prefix', () => {
    assert.deepEqual(
      listFeatureLines([
        'template',
        'notes',
        '2026-1-01-short',
        '20261201-no-dash',
        '2026-12-10-',
        '2026-12-10-ok',
      ]),
      ['2026-12-10  ok'],
    );
  });

  test('returns no line when there is no demand', () => {
    assert.deepEqual(listFeatureLines(['template']), []);
  });
});

describe('list-features.mjs', () => {
  let sandbox;
  const featuresDir = () => join(sandbox, '.sdd', 'features');
  const run = () => spawnSync(process.execPath, [LIST_FEATURES, sandbox], { encoding: 'utf8' });

  beforeEach(() => {
    sandbox = mkdtempSync(join(tmpdir(), 'list-features-'));
    mkdirSync(join(featuresDir(), 'template'), { recursive: true });
  });

  afterEach(() => {
    rmSync(sandbox, { recursive: true, force: true });
  });

  test('prints one line per demand folder, oldest first, ignoring files', () => {
    mkdirSync(join(featuresDir(), '2026-12-10-second'));
    mkdirSync(join(featuresDir(), '2026-01-05-first'));
    writeFileSync(join(featuresDir(), '2026-03-03-a-file.md'), '# not a folder');
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, '2026-01-05  first\n2026-12-10  second\n');
  });

  test('prints the empty message and exits 0 when there is no demand', () => {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, 'Nenhuma demanda em .sdd/features/.\n');
  });

  test('prints the empty message and exits 0 when .sdd/features/ does not exist', () => {
    rmSync(join(sandbox, '.sdd'), { recursive: true, force: true });
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, 'Nenhuma demanda em .sdd/features/.\n');
  });
});
