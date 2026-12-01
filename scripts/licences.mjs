/**
 * Writes THIRD_PARTY_LICENSES.txt: every port of a community script (src/community/*.ts) with its original title,
 * author and licence, read from the `Reference:`, `Licence:` and `Original notice:` lines of its header comment.
 *
 *   node scripts/licences.mjs           -> writes THIRD_PARTY_LICENSES.txt
 *   node scripts/licences.mjs --check   -> fails when a port has no licence line or the file is out of date
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'THIRD_PARTY_LICENSES.txt');

/** The value of a `Key:` line of the header, with its continuation lines. */
function field(header, key) {
  const lines = header.split(/\r?\n/).map((l) => l.replace(/^\s*\/?\*+\/?\s?/, '').trimEnd());
  const i = lines.findIndex((l) => l.startsWith(`${key}:`));
  if (i < 0) return '';
  const out = [lines[i].slice(key.length + 1).trim()];
  for (let j = i + 1; j < lines.length && lines[j] && !/^[A-Z][\w ]*:/.test(lines[j]); j++) out.push(lines[j].trim());
  return out.join(' ');
}

/** One entry per community port: file, reference, licence, notice. */
export function communityLicences(root = ROOT) {
  const dir = join(root, 'src', 'community');
  return readdirSync(dir).filter((f) => f.endsWith('.ts')).sort().map((file) => {
    const src = readFileSync(join(dir, file), 'utf8');
    const header = src.slice(0, src.indexOf('*/') + 2);
    return { file: `src/community/${file}`, reference: field(header, 'Reference'), licence: field(header, 'Licence'), notice: field(header, 'Original notice') };
  });
}

/** Licence group of a `Licence:` line: its name, without the source note, the link and the MIT note. */
const groupOf = (licence) => licence.replace(/ This file is not covered.*$/, '').split(/, as the original| \(http/)[0].replace(/\.$/, '');

export function render(entries) {
  const groups = new Map();
  for (const e of entries) {
    const g = groupOf(e.licence);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(e);
  }
  const order = [...groups.keys()].sort((a, b) => groups.get(b).length - groups.get(a).length);
  const out = [
    'Third-party licences',
    '',
    'The MIT licence of this package (LICENSE) covers its own code. Each file of src/community/ is a port of a',
    'community Pine script and keeps the licence of that script, as stated in the header of the file and below.',
    'A file marked "not covered by the MIT licence of the package" is not licensed by this package.',
    '',
  ];
  for (const g of order) {
    const list = groups.get(g);
    out.push('='.repeat(100), `${g[0].toUpperCase()}${g.slice(1)} (${list.length} file${list.length > 1 ? 's' : ''})`, '='.repeat(100));
    if (list[0].licence.includes('not covered by the MIT licence')) out.push('Not covered by the MIT licence of the package.');
    for (const e of list) out.push(`${e.file}: ${e.reference}${e.notice ? ` (${e.notice})` : ''}`);
    out.push('');
  }
  return out.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const entries = communityLicences();
  const missing = entries.filter((e) => !e.licence);
  if (missing.length) {
    console.error(`No Licence line in: ${missing.map((e) => e.file).join(', ')}`);
    process.exit(1);
  }
  const text = render(entries);
  if (process.argv.includes('--check')) {
    if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== text) {
      console.error('THIRD_PARTY_LICENSES.txt is out of date: run node scripts/licences.mjs');
      process.exit(1);
    }
    console.log(`${entries.length} community ports, licences up to date`);
  } else {
    writeFileSync(OUT, text);
    console.log(`THIRD_PARTY_LICENSES.txt: ${entries.length} community ports`);
  }
}
