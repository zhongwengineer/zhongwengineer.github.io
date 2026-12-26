// Builds the fixture site and the real site, and checks the build-time alignment warnings.
// No server needed. Run: node test/alignment.mjs
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import assert from 'node:assert';

const build = (...args) => {
  const out = mkdtempSync(tmpdir() + '/align-');
  const r = spawnSync('node_modules/.bin/hugo', ['-d', out, ...args], { encoding: 'utf8' });
  rmSync(out, { recursive: true, force: true });
  assert.equal(r.status, 0, r.stderr + r.stdout);
  return r.stdout + r.stderr;
};

// Fixtures: test/fixtures/content has one aligned page and two broken ones.
const log = build('--contentDir', 'test/fixtures/content');
const warnings = log.split(/^WARN\s+/m).slice(1);
const forPage = p => warnings.find(w => w.startsWith(`alignment: ${p}:`)) ?? '';

assert.equal(forPage('/chapters/aligned/'), '', 'aligned page must not warn (lists, quotes, code, wrapped lines, footnotes)');

const offset = forPage('/chapters/offset/');
assert.match(offset, /en 9 blocks, zh-hans 7 blocks/);
assert.match(offset, /section "One" \/ "一": en 4 blocks, zh-hans 3 \(offset \+1; rows after this section are \+1 out of line\)/);
assert.match(offset, /split or joined on one side/);
assert.match(offset, /section "Two" \/ "二": en 3 blocks, zh-hans 2 \(offset \+1; rows after this section are \+2 out of line\)/);
assert.match(offset, /en text "Text before the picture\." \| zh-hans picture "图片前的文字。 \[picture: 船\]"/);

assert.match(forPage('/chapters/levels/'), /heading 2 has a different level: en h2 "Chapter", zh-hans h1 "章"/);
console.log('fixtures: ok', warnings.length, 'warnings');

// The real site must have no alignment warnings.
const real = build().split('\n').filter(l => l.includes('alignment:'));
assert.deepEqual(real, [], 'the site has pages that do not line up:\n' + real.join('\n'));
console.log('site: ok, no alignment warnings');
