/**
 * Licences of the community ports: every src/community file states the licence of its original script, and
 * THIRD_PARTY_LICENSES.txt (written by scripts/licences.mjs) lists them as they are.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
// @ts-expect-error plain JavaScript build script
import { communityLicences, render } from '../../scripts/licences.mjs';

const ROOT = join(__dirname, '..', '..');

describe('community licences', () => {
  const entries = communityLicences(ROOT) as { file: string; reference: string; licence: string }[];

  it('every port has a Licence line', () => {
    expect(entries.filter((e) => !e.licence).map((e) => e.file)).toEqual([]);
  });

  it('THIRD_PARTY_LICENSES.txt is up to date (node scripts/licences.mjs)', () => {
    const text = readFileSync(join(ROOT, 'THIRD_PARTY_LICENSES.txt'), 'utf8').replace(/\r\n/g, '\n');
    expect(text === render(entries)).toBe(true);
  });
});
