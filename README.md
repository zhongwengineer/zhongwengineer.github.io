# zhongwengineer

A bilingual Hugo site. Each page shows English and Simplified Chinese in two aligned panes.

## Start

```sh
npm install
npm run dev      # http://localhost:1313
npm run build    # writes the site to public/
```

## Add a chapter

1. Make a folder in `content/chapters/`, for example `03-name/`.
2. Write `index.en.md` and `index.zh-hans.md` in that folder.
3. Put pictures in the same folder. Both languages use the same pictures.

Front matter:

```yaml
title: The Road
weight: 3          # chapter order
transition: slide  # fade | slide | flip | none
```

**Important:** The site pairs blocks by position. Block 1 in English pairs with block 1 in Chinese, and so on. A block is a heading, paragraph, picture, list or quote. Keep the same number of blocks in the same order in the two files.

## Add a chapter as one interleaved file

You can also write the two languages in one file. All chapters are in `content/chapters/`. The file name tells the format:

| Files in the chapter folder | Format |
|---|---|
| `index.en.md` and `index.zh-hans.md` | Two files, one for each language |
| `index.md` (no language suffix) | One interleaved file |

1. Make a folder in `content/chapters/`, for example `content/chapters/04-name/`.
2. Write `index.md` in that folder. Put pictures in the same folder.

```markdown
---
title:
  en: The Road
  zh-hans: 路
weight: 4
transition: flip
tags: [hope]
---

::: en
## Hope
I thought: hope cannot be said to exist…

::: zh-hans
## 希望
我想：希望本是无所谓有…
```

Each `::: <language>` line starts a section. Text after the language on the same line is part of that section. The site joins the sections of each language in order and makes a normal page for each language. Each language must have the same number of sections. The build stops if the counts are different or a marker names an unknown language. The adapter that reads these files is `content/chapters/_content.gotmpl`. Hugo does not read an `index.md` with no suffix as a page (`ignoreFiles` in `hugo.toml`), so the adapter is the only thing that reads it.

The two formats can be used together. Use one format for each chapter, not both.

## Tags

1. Add tags to the front matter of a chapter: `tags: [home, memory]`. In a two-file chapter, put the same tags in the two files.
2. Add a label for each tag in `data/tags.yaml`:

   ```yaml
   memory: { en: Memory, zh-hans: 记忆 }
   ```

The site shows the tags below the chapter title, makes a page for each tag (`/tags/memory/`), and makes a list of all tags (`/tags/`). On the home page, the tag buttons filter the chapter list. If you select more than one tag, the list shows only the chapters that have all the selected tags.

## Alignment warnings

The panes pair blocks by position. When one language has a missing, extra, split or joined block, every later row is out of line. The build (and `npm run dev` when it starts) shows a warning like this:

```
WARN  alignment: /chapters/china-2185/: the panes will not line up (en 1068 blocks, zh-hans 1067 blocks).
  section "Artificial Intelligence, Control …" / "人工智能、控制系统与战争": en 8 blocks, zh-hans 7 (offset +1; rows after this section are +1 out of line).
    first different block: #5 in the section, where #0 is the heading (#13 en, #13 zh-hans on the page): en text "Further, that the …" | zh-hans picture "此外，高度信息化社会 …"
```

How to read it:

- **section:** the first sections (by heading) where the block counts are different, and the offset in each. Fix the first section first: the offsets add up, so one fix can repair all later rows.
- **first different block:** the first block in that section where one side has a heading, picture or text and the other side has a different kind. In the example, the Chinese picture is on the same line as the paragraph before it, so they make one block. Put a blank line between them.
- **all blocks in this section are text:** look for a paragraph that is split into two on one side, or two paragraphs that are joined (a missing blank line).
- **heading has a different level:** the outlines are different (for example `#` against `##`). Fix this first.

The check is in `layouts/_partials/align-check.html`. `npm run test:align` tests it with the pages in `test/fixtures/content/`, and checks that the real site has no alignment warnings.

## Markdown features

| Feature | Syntax |
|---|---|
| In-text note (short) | `{{< aside >}}about 1,000 km{{< /aside >}}` |
| Footnote (long) | `text[^id]` and `[^id]: note text` |
| Picture | `![alt text](boat.svg "title")` |

## Reader features

- Move the pointer over a block. The site highlights the block and its pair, and shows the translation in a tooltip.
- When the text area is narrow (less than 48rem), the site shows one language only. Tap a block to show its translation below it. Tap again to hide it.
- The 文A button turns on interlinear mode: each translation shows below its block, at all screen widths. Keyboard and screen-reader users can use this mode to get all translations.
- The sidebar shows the chapters and the sections of the current chapter in the two languages. Use the ☰ button to open or close it. On phones, the buttons are at the bottom right, and the sidebar closes after you tap a link.
- The left and right arrow keys go to the previous or next chapter.
- The language links at the bottom of the sidebar change which language is on the left.

## Word popups

In interlinear mode (the 文A button), move the pointer over Chinese text, or tap it on a touch screen. The site highlights the longest dictionary word that starts at that character, and shows its pinyin and definitions. Traditional and simplified characters both work.

- The dictionary is [CC-CEDICT](https://cc-cedict.org/) (license CC BY-SA 4.0). The sidebar shows the credit.
- `npm run dict` (`scripts/build-dict.mjs`) downloads CC-CEDICT once into `dict/`, and writes `assets/dict.json` with only the words that occur in `content/`. `npm run dev` and `npm run build` run it first.
- The browser loads `assets/dict.json` the first time you use a word popup. The site stays static: there is no server code.
- If you add Chinese text while `npm run dev` runs, new words get popups after you run `npm run dict` again (or start the server again).

## Transitions

The site uses CSS view transitions. Set the default in `hugo.toml` (`params.transition`). Set one page with `transition` in its front matter.

Change the speed and the distance in `assets/css/main.css` (`--vt-duration`, `--vt-easing`, `--vt-distance`). To add a transition, add CSS rules for `html:active-view-transition-type(<name>)`. Browsers without view transitions change pages with no animation.

## Packages

- Hugo (installed with npm as `hugo-extended`)
- `@floating-ui/dom` for the tooltip and popup positions
- CC-CEDICT for the word popups (data, downloaded by `npm run dict`)

## Test

`npm run test:align` needs no server. For all tests, start the server on port 1414 (`npm run dev -- --port 1414`), then run `npm test`.
