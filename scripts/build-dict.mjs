// Builds assets/dict.json: the CC-CEDICT entries for every Chinese word that occurs in content/.
// The browser loads it in interlinear mode for word popups. Runs before `npm run dev` and `npm run build`.
// CC-CEDICT: https://cc-cedict.org, license CC BY-SA 4.0. The file is downloaded once into dict/.
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import assert from 'node:assert';

const SRC = 'dict/cedict.txt.gz';
const URL = 'https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.txt.gz';
const MAX = 12; // longest word to look for

// Tone numbers to tone marks: a and e take the mark, then the o of "ou", else the last vowel.
const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
export const toneMarks = py => py.replace(/u:/gi, m => (m[0] === 'U' ? 'Ü' : 'ü')).replace(/([a-zü]+)([1-5])/gi, (_, syl, t) => {
  if (t === '5') return syl;
  const low = syl.toLowerCase();
  const i = /[ae]/.test(low) ? low.search(/[ae]/) : low.includes('ou') ? low.indexOf('o') : Math.max(...[...'iouü'].map(v => low.lastIndexOf(v)));
  if (i < 0) return syl;
  const mark = MARKS[low[i]][t - 1];
  return syl.slice(0, i) + (syl[i] === low[i] ? mark : mark.toUpperCase()) + syl.slice(i + 1);
});
assert.equal(toneMarks('chuan2 tong3'), 'chuán tǒng');
assert.equal(toneMarks('lu:4 se4'), 'lǜ sè');
assert.equal(toneMarks('dou4 fu5 zha1'), 'dòu fu zhā');
assert.equal(toneMarks('Bei3 jing1'), 'Běi jīng');
assert.equal(toneMarks('zhou1 gui4'), 'zhōu guì');
assert.equal(toneMarks('Ou1 zhou1'), 'Ōu zhōu');
assert.equal(toneMarks('er2'), 'ér');

if (!existsSync(SRC)) {
  console.log('dict: downloading CC-CEDICT');
  mkdirSync('dict', { recursive: true }); // dict/ is gitignored, so a fresh checkout has no folder
  const r = await fetch(URL);
  assert.ok(r.ok, `download failed: ${r.status}`);
  writeFileSync(SRC, Buffer.from(await r.arrayBuffer()));
}

// Dictionary: both the traditional and the simplified form point to the entries.
const dict = new Map();
for (const line of gunzipSync(readFileSync(SRC)).toString('utf8').split('\n')) {
  const m = /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/.exec(line);
  if (!m) continue;
  const entry = [toneMarks(m[3]), m[4].split('/').join('; ')];
  for (const w of new Set([m[1], m[2]])) (dict.get(w) ?? dict.set(w, []).get(w)).push(entry);
}

// Every dictionary word that starts anywhere in a run of Han characters in the content.
const files = dir => readdirSync(dir).flatMap(f => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : f.endsWith('.md') ? [join(dir, f)] : []));
const out = {};
for (const f of files('content')) {
  for (const [run] of readFileSync(f, 'utf8').matchAll(/\p{Script=Han}+/gu)) {
    const ch = [...run];
    for (let i = 0; i < ch.length; i++)
      for (let n = 1; n <= MAX && i + n <= ch.length; n++) {
        const w = ch.slice(i, i + n).join('');
        if (dict.has(w)) out[w] = dict.get(w);
      }
  }
}
writeFileSync('assets/dict.json', JSON.stringify(out));
console.log(`dict: ${Object.keys(out).length} words, ${(statSync('assets/dict.json').size / 1024).toFixed(0)} KiB`);
