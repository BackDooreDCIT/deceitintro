# deceitintro

A minimalistic dark-themed introduction page, built like a terminal.

**Live:** <https://deceit.site.je/>

```
deceit/
├── about
├── hobbies/
│   ├── gaming/
│   │   ├── osu!
│   │   ├── VALORANT
│   │   └── Minecraft
│   ├── coding
│   └── others
└── social
```

## What it does

- **Boot sequence.** A bootloader prompt types itself out, then a kernel log and
  systemd-style `[  OK  ]` units print line by line before the site fades in
  (~2.6s). Any key or click skips it.
- **ASCII wordmark.** The hero is a 60×13 figlet rendering of *deceit*. I ship it
  as a PNG so it looks identical everywhere.
- **Scroll-in navbar.** Scroll past the hero and a bar slides down with the
  wordmark and links.
- **File-explorer tree.** Collapsible folders, one content pane, deep-linkable
  sections, full keyboard navigation.

## Running it

No build step, no bundler, no dependencies. Clone it and open `index.html`, or
serve the folder:

```sh
python -m http.server 8000
```

I'd use the server over `file://` — the font and the `js/` files load either
way, but it matches production.

## Layout

```
index.html              markup only, no inline script
styles.css              all styles, custom properties at the top
js/
  boot-gate.js          render-blocking; sets .booting before first paint
  explorer.js           navbar observer + tree/tab behaviour
  boot.js               the boot animation
fonts/
  mononoki-Regular.woff2
  OFL.txt               font licence
ascii.text              source of the wordmark art
deceit.png              the art, pre-rendered at 1634×588
favicon.svg / .ico      `>_` prompt mark
apple-touch-icon.png
```

## Notes to self

**Theming.** The palette is in `:root` at the top of `styles.css` — `--bg`,
`--fg`, `--muted`, plus `--mono` for the site and `--console` for the boot
screen. I kept those two fonts separate on purpose so the boot reads as a real
prompt rather than as part of the page.

**Boot text.** The `LINES` array in `js/boot.js`. I need to keep lines at or
under **61 characters** — any longer and they wrap on a 360px phone, which
breaks the column alignment. Timing is the `t += …` values in the same file.

**Don't put `defer` on `boot-gate.js`.** No `type="module"` either. Both hold
execution until after parsing, so the page paints before `.booting` applies —
which is the exact flash that script exists to prevent.

**Adding a tree node** touches four things in `index.html`: a `<button>` in the
tree (with `data-key`, `data-parent`, and the right `├──`/`└──` glyph), a
matching `<article>` panel, and `aria-controls` / `aria-labelledby` wiring them
together. Last child of a folder gets `└──`, everything above it gets `├──`.

I also need to bump `min-height` on `.tree` in `styles.css`. It reserves the
expanded tree's height so opening a folder doesn't shove the footer down —
roughly `1.71rem` per row.

**Changing the wordmark art.** `ascii.text` is the source, but `deceit.png` is
pre-rendered, so editing the text file on its own does nothing. The PNG was
drawn with System.Drawing at 48px mononoki, measuring the font's ink bounds so
the row pitch matches the glyph height and the strokes actually connect.
Re-rendering needs that script, which isn't in this repo.

**Accessibility.** The tree is a real `tablist`/`tab`/`tabpanel` with roving
tabindex. Arrows and `hjkl` move and expand/collapse. The boot screen is skipped
under `prefers-reduced-motion` and for any URL with a hash, so deep links land
straight on the right panel. With JavaScript off the boot screen never shows and
every panel renders stacked, so nothing is unreachable.

## Credits

[mononoki](https://github.com/madmalik/mononoki) by Matthias Tellen, SIL Open
Font License 1.1 — see [`fonts/OFL.txt`](fonts/OFL.txt).
