// Run `npm run dev -- --port 1414` first. Hovers a paragraph in headless Chrome (macOS path), asserts the tooltip.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
const dir = mkdtempSync(tmpdir() + '/hover-');
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless', '--remote-debugging-port=9333', '--window-size=1400,1000', `--user-data-dir=${dir}/prof`, 'about:blank']);
process.on('exit', () => chrome.kill()); // also when an assertion fails, so no browser keeps the port
await new Promise(r => setTimeout(r, 1500));
const [t] = await (await fetch('http://localhost:9333/json')).json();
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const send = (method, params = {}) => new Promise(r => { const i = ++id; ws.addEventListener('message', function f(m) { const d = JSON.parse(m.data); if (d.id === i) { ws.removeEventListener('message', f); r(d.result); } }); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async e => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result.value;
await send('Page.navigate', { url: 'http://localhost:1414/chapters/01-journey/' });
for (let i = 0; i < 50 && !(await ev(`!!document.getElementById('tip')`)); i++) await new Promise(r => setTimeout(r, 100));
const box = await ev(`(() => { const r = document.querySelectorAll('.body > .pane.a > p')[1].getBoundingClientRect(); return [r.x + 40, r.y + 20]; })()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box[0], y: box[1] });
await new Promise(r => setTimeout(r, 400));
const s = await ev(`({ hidden: tip.hidden, lang: tip.lang, text: tip.textContent.slice(0, 12), hl: document.querySelectorAll('.hl').length, ids: tip.querySelectorAll('[id]').length })`);
console.log(s);
assert.deepEqual([s.hidden, s.lang, s.hl, s.ids], [false, 'zh-Hans', 2, 0]);
writeFileSync(`${dir}/hover.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));

// Interlinear switch on a wide screen: every translation shows below its block.
await ev(`document.getElementById('interlinear').click()`);
const inter = await ev(`(() => { const pa = document.querySelectorAll('.body > .pane.a > *')[2], pb = pa.pair; return { below: pb.getBoundingClientRect().top >= pa.getBoundingClientRect().bottom - 12, shown: getComputedStyle(pb).display !== 'none' }; })()`);
console.log('interlinear', inter);
assert.deepEqual(inter, { below: true, shown: true });
await ev(`document.getElementById('interlinear').click()`);

// Phone width: translations are hidden; a tap shows one below its block and no tooltip.
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.reload'); await new Promise(r => setTimeout(r, 1500));
const before = await ev(`getComputedStyle(document.querySelectorAll('.body > .pane.b > *')[2]).display`);
const pt = await ev(`(() => { const r = document.querySelectorAll('.body > .pane.a > *')[2].getBoundingClientRect(); scrollTo(0, 0); return [r.x + 30, r.y + 15]; })()`);
for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: pt[0], y: pt[1], button: 'left', clickCount: 1 });
await new Promise(r => setTimeout(r, 300));
const phone = await ev(`(() => { const pa = document.querySelectorAll('.body > .pane.a > *')[2], pb = pa.pair; return { before: ${JSON.stringify(before)}, shown: getComputedStyle(pb).display !== 'none', below: pb.getBoundingClientRect().top >= pa.getBoundingClientRect().bottom - 12, tip: tip.hidden }; })()`);
console.log('phone', phone);
assert.deepEqual(phone, { before: 'none', shown: true, below: true, tip: true });
writeFileSync(`${dir}/phone.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));

// Interleaved chapter: both panes render and the picture loads. Tags show under the title.
await send('Emulation.clearDeviceMetricsOverride');
await send('Page.navigate', { url: 'http://localhost:1414/chapters/02-the-road/' });
await new Promise(r => setTimeout(r, 1500));
const ch2 = await ev(`({ a: document.querySelectorAll('.body > .pane.a > *').length, b: document.querySelectorAll('.body > .pane.b > *').length, img: [...document.images].every(i => i.naturalWidth > 0), tags: document.querySelectorAll('.tags a').length })`);
console.log('interleaved', ch2);
assert.ok(ch2.a > 0 && ch2.a === ch2.b && ch2.img && ch2.tags === 2);
writeFileSync(`${dir}/ch2.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));

// Home tag filter: one tag selected shows only chapters with that tag.
await send('Page.navigate', { url: 'http://localhost:1414/' });
await new Promise(r => setTimeout(r, 1500));
const shown = () => ev(`[...document.querySelectorAll('.chapters > li')].filter(li => !li.hidden).length`);
const all = await shown();
await ev(`document.querySelector('.tag-filter [data-tag=hope]').click()`);
const hope = await shown();
await ev(`document.querySelector('.tag-filter [data-tag=winter]').click()`);
const both = await shown();
console.log('filter', { all, hope, both });
const expect = await ev(`(() => { const lis = [...document.querySelectorAll('.chapters > li')], has = (li, t) => li.dataset.tags.split(' ').includes(t); return [lis.length, lis.filter(li => has(li, 'hope')).length, lis.filter(li => has(li, 'hope') && has(li, 'winter')).length]; })()`);
assert.deepEqual([all, hope, both], expect);
writeFileSync(`${dir}/home.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));

// Nested sidebar sections: one top-level item per h1, children inside, fold buttons work.
// Uses China 2185 (h1 chapters with h2 sections), so it depends on that file keeping this shape.
// The file is a work in progress, so use whichever language page has the h1 headings in its left pane.
for (const url of ['/chapters/china-2185/', '/zh-hans/chapters/china-2185/']) {
  await send('Page.navigate', { url: 'http://localhost:1414' + url });
  await new Promise(r => setTimeout(r, 2000));
  if (await ev(`document.querySelectorAll('.body > .pane.a > h1').length`)) break;
}
const nest = await ev(`(() => {
  const top = document.querySelectorAll('#sections > li'), h1 = document.querySelectorAll('.body > .pane.a > h1');
  const first = top[0], fold = first.querySelector(':scope > .fold'), child = first.querySelector(':scope > ol > li > a');
  const r = { top: top.length, h1: h1.length, open: fold.getAttribute('aria-expanded'), child: child.textContent.slice(0, 22), deepFolded: document.querySelectorAll('#sections ol .fold[aria-expanded=true]').length };
  fold.click();
  r.hidden = getComputedStyle(first.querySelector(':scope > ol')).display;
  fold.click();
  return r;
})()`);
console.log('nested', nest);
assert.deepEqual([nest.top, nest.open, nest.deepFolded, nest.hidden], [nest.h1, 'true', 0, 'none']);
assert.ok(nest.top > 0 && nest.child.startsWith('The Translator'));
writeFileSync(`${dir}/nested.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));

// Word popups in interlinear mode: the longest dictionary word under the pointer, traditional text.
await send('Page.navigate', { url: 'http://localhost:1414/chapters/the-story-of-spring-pigs/' });
await new Promise(r => setTimeout(r, 1500));
await ev(`document.getElementById('interlinear').click()`);
await ev(`(() => {
  const w = document.createTreeWalker(document.querySelector('.body > .pane.b'), NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const i = n.data.indexOf('豆腐渣工程');
    if (i < 0) continue;
    n.parentElement.scrollIntoView({ block: 'center', behavior: 'instant' });
    window.__at = [n, i];
    return true;
  }
})()`);
await new Promise(r => setTimeout(r, 300));
const at = await ev(`(() => { const [n, i] = window.__at; const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
  const b = r.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at[0], y: at[1] });
await new Promise(r => setTimeout(r, 1200));
const word = await ev(`({ hidden: word.hidden, head: word.querySelector('strong')?.textContent, py: word.querySelector('.py')?.textContent, hl: CSS.highlights.has('word') })`);
console.log('word', word);
assert.deepEqual(word, { hidden: false, head: '豆腐渣工程', py: 'dòu fu zhā gōng chéng', hl: true });
writeFileSync(`${dir}/word.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
console.log('screenshots in', dir);
chrome.kill(); process.exit(0);
