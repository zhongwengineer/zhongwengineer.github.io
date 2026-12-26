import { computePosition, autoUpdate, offset, flip, shift } from '@floating-ui/dom';

const root = document.documentElement;
const a = document.querySelector('.body > .pane.a');
const b = document.querySelector('.body > .pane.b');

// shortcut: blocks pair by position, so each translation must keep the same top-level block order; add explicit block IDs if texts diverge.
if (a && b) [...a.children].forEach((el, i) => {
  const p = b.children[i];
  if (p) { el.pair = p; p.pair = el; }
});
// In the stacked layout each translation goes directly below its block.
if (b) [a, b].forEach((pane, k) => [...pane.children].forEach((el, i) => el.style.order = 2 * i + k));
const stacked = () => getComputedStyle(a.parentElement).getPropertyValue('--stacked').trim() === '1';

// Hover a block: highlight it and its pair, and show the pair in a tooltip.
const tip = Object.assign(document.createElement('div'), { id: 'tip', role: 'tooltip', hidden: true });
document.body.append(tip);
let current, stop;

function hide() {
  stop?.();
  current?.classList.remove('hl');
  current?.pair?.classList.remove('hl');
  current = undefined;
  tip.hidden = true;
}

function show(el) {
  hide();
  const p = el.pair;
  if (!p || !p.textContent.trim() || p.matches('.footnotes')) return;
  current = el;
  el.classList.add('hl');
  p.classList.add('hl');
  tip.lang = p.parentElement.lang;
  tip.replaceChildren(...p.cloneNode(true).childNodes);
  tip.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  tip.hidden = false;
  stop = autoUpdate(el, tip, () =>
    computePosition(el, tip, { placement: 'bottom-start', middleware: [offset(8), flip(), shift({ padding: 8 })] })
      .then(({ x, y }) => Object.assign(tip.style, { left: `${x}px`, top: `${y}px` })));
}

document.querySelector('.bitext.body')?.addEventListener('pointerover', e => {
  const el = e.target.closest('.body > .pane > *');
  if (el && el !== current && !stacked()) show(el);
});
document.querySelector('.bitext.body')?.addEventListener('pointerleave', hide);

// Stacked layout: a tap on a block shows or hides its translation below it.
// Keyboard and screen-reader users get all translations with the interlinear switch.
document.querySelector('.bitext.body')?.addEventListener('click', e => {
  const el = e.target.closest('.body > .pane > *');
  if (!el?.pair || !stacked() || e.target.closest('a') || getSelection().toString()) return;
  (el.closest('.pane.b') ? el : el.pair).classList.toggle('open');
});

// In-page sections in the sidebar, bilingual, nested by heading level (h1-h4).
// A skipped level (h1 then h3) nests one step down. Top-level branches start open, deeper ones folded.
const list = document.getElementById('sections');
if (list && a) {
  const stack = [{ level: 0, li: null }];
  for (const h of a.querySelectorAll(':scope > :is(h1, h2, h3, h4)')) {
    const level = +h.localName[1];
    while (stack.at(-1).level >= level) stack.pop();
    const parent = stack.at(-1).li;
    let ol = parent ? parent.querySelector(':scope > ol') : list;
    if (!ol) {
      ol = parent.appendChild(document.createElement('ol'));
      const fold = Object.assign(document.createElement('button'), { type: 'button', className: 'fold' });
      fold.setAttribute('aria-label', 'Show or hide subsections / 展开或收起小节');
      fold.setAttribute('aria-expanded', stack.length === 2);
      parent.prepend(fold);
    }
    const link = Object.assign(document.createElement('a'), { href: `#${h.id}`, textContent: h.textContent });
    if (h.pair) link.append(' ', Object.assign(document.createElement('span'), { className: 'alt', lang: b.lang, textContent: h.pair.textContent }));
    const li = document.createElement('li');
    li.append(link);
    ol.append(li);
    stack.push({ level, li });
  }
  list.addEventListener('click', e => {
    const fold = e.target.closest('.fold');
    fold?.setAttribute('aria-expanded', fold.getAttribute('aria-expanded') !== 'true');
  });
  // Open every branch above the section in the URL.
  const openTo = hash => {
    let li = [...list.querySelectorAll('a')].find(l => l.hash === hash)?.parentElement;
    while ((li = li?.parentElement.closest('li')) && list.contains(li)) li.querySelector(':scope > .fold').setAttribute('aria-expanded', true);
  };
  openTo(location.hash);
  addEventListener('hashchange', () => openTo(location.hash));
}

// Section jumps inside the page use a same-document view transition.
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  const target = link && document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!target || !document.startViewTransition || root.dataset.transition === 'none') return;
  e.preventDefault();
  const vt = document.startViewTransition(() => {
    target.scrollIntoView();
    history.pushState(null, '', link.hash);
  });
  vt.types?.add('section');
});

// Sidebar toggle. The initial state is set by the inline script in <head>.
const toggle = document.getElementById('toc-toggle');
const sync = () => toggle.setAttribute('aria-expanded', root.dataset.toc === 'open');
sync();
toggle.addEventListener('click', () => {
  localStorage.toc = root.dataset.toc = root.dataset.toc === 'open' ? 'closed' : 'open';
  sync();
});

// Interlinear switch: shows every translation below its block, at any width.
const inter = document.getElementById('interlinear');
const syncInter = () => inter.setAttribute('aria-pressed', root.dataset.interlinear === 'on');
syncInter();
inter.addEventListener('click', () => {
  hide();
  localStorage.interlinear = root.dataset.interlinear = root.dataset.interlinear === 'on' ? 'off' : 'on';
  syncInter();
});

// When the sidebar covers the page, close it after a link tap.
document.getElementById('toc').addEventListener('click', e => {
  if (e.target.closest('a') && !matchMedia('(min-width: 70rem)').matches) {
    localStorage.toc = root.dataset.toc = 'closed';
    sync();
  }
});

// Tag filter on the home page: show only chapters that have every selected tag.
const filter = document.querySelector('.tag-filter');
if (filter) {
  filter.hidden = false;
  filter.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') !== 'true');
    const on = [...filter.querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.tag);
    for (const li of document.querySelectorAll('.chapters > li')) {
      const tags = li.dataset.tags.split(' ');
      li.hidden = !on.every(t => tags.includes(t));
    }
  });
}

// Word popups in interlinear mode: CC-CEDICT entries for the Chinese word under the pointer.
// The dictionary (assets/dict.json, made by scripts/build-dict.mjs) loads on first use.
// The longest dictionary word that starts at the character under the pointer wins, so no segmentation is needed.
const wordTip = Object.assign(document.createElement('div'), { id: 'word', role: 'tooltip', hidden: true });
document.body.append(wordTip);
const HAN = /\p{Script=Han}/u;
let dict, shown;
const loadDict = () => (dict ??= fetch(root.dataset.dict).then(r => r.json()));
const hideWord = () => { wordTip.hidden = true; CSS.highlights?.delete('word'); shown = undefined; };

async function lookupWord(x, y) {
  const pos = document.caretPositionFromPoint?.(x, y) ?? document.caretRangeFromPoint?.(x, y);
  const node = pos?.offsetNode ?? pos?.startContainer;
  if (node?.nodeType !== Node.TEXT_NODE || !node.parentElement.closest('.body')) return hideWord();
  // The caret offset can be on either side of the character under the pointer.
  const charRange = i => { const r = document.createRange(); r.setStart(node, i); r.setEnd(node, i + 1); return r; };
  const hit = i => { if (i < 0 || i >= node.data.length) return false; const b = charRange(i).getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; };
  const off = pos.offset ?? pos.startOffset;
  const start = hit(off) ? off : hit(off - 1) ? off - 1 : -1;
  if (start < 0 || !HAN.test(node.data[start])) return hideWord();
  const words = await loadDict();
  let len = Math.min(12, node.data.length - start);
  while (len > 0 && !words[node.data.slice(start, start + len)]) len--;
  if (!len) return hideWord();
  if (shown?.node === node && shown.start === start) return;
  shown = { node, start };
  const word = node.data.slice(start, start + len);
  const range = document.createRange();
  range.setStart(node, start);
  range.setEnd(node, start + len);
  if (window.Highlight) CSS.highlights.set('word', new Highlight(range));
  const head = Object.assign(document.createElement('strong'), { lang: 'zh', textContent: word });
  wordTip.replaceChildren(head, ...words[word].slice(0, 4).map(([py, defs]) => {
    const row = document.createElement('div');
    row.append(Object.assign(document.createElement('span'), { className: 'py', textContent: py }), defs);
    return row;
  }));
  wordTip.hidden = false;
  const { x: left, y: top } = await computePosition(range, wordTip, { placement: 'top', middleware: [offset(6), flip(), shift({ padding: 8 })] });
  Object.assign(wordTip.style, { left: `${left}px`, top: `${top}px` });
}

const body = document.querySelector('.bitext.body');
if (body && root.dataset.dict) {
  let queued = false;
  const onPointer = e => {
    if (root.dataset.interlinear !== 'on' || queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; lookupWord(e.clientX, e.clientY); });
  };
  body.addEventListener('pointermove', e => e.pointerType === 'mouse' && onPointer(e));
  body.addEventListener('pointerdown', e => e.pointerType !== 'mouse' && onPointer(e)); // touch: tap a word
  body.addEventListener('pointerleave', hideWord);
  addEventListener('scroll', hideWord, { passive: true });
  inter.addEventListener('click', hideWord);
}

// Arrow keys page between chapters.
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest('input, textarea, [contenteditable]')) return;
  const rel = { ArrowLeft: 'prev', ArrowRight: 'next' }[e.key];
  if (rel) document.querySelector(`a[rel="${rel}"]`)?.click();
});
