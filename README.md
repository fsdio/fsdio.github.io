# fsdioOS 98 — a portfolio disguised as an operating system

A personal engineering portfolio for **Rahmat Sunjani**, built as a playful but honest classic desktop: boot screen, draggable windows, menus, taskbar, Start menu, visitor counter, guestbook and three skins (Windows 98, classic Mac OS, Y2K chrome).

The content is the point. The operating system is the wrapper: five pages, honest roadmap statuses, dated learning notes and real repository links.

Live site: **https://fsdio.github.io/**

---

## Design direction

- **Old web / indie web** energy: marquee, badges, status bar, visible file paths, under-construction strip, pixel UI type.
- **Classic desktop OS** language: Win98 bevels and title bars, Mac OS Classic traffic controls and pinstripes, a Y2K chrome skin with starfield wallpaper.
- **No raster images.** Every icon, control glyph and the favicon is hand-drawn SVG. The only binary assets are the two licensed pixel-font files.
- **Desktop metaphor with real behaviour:** the window can be dragged, resized, minimized, maximized and closed; menus open with a keyboard; dialogs trap focus; preferences persist.

The shell is decoration, but it never lies about the work. Nothing is marked completed until there is working code behind it.

---

## What is in the box

| Feature | Details |
| --- | --- |
| Five documents | Home, Roadmap, Projects, Learning Log, About |
| Desktop shell | Boot sequence, desktop icons, one application window, menu bar, status bar, taskbar, tray clock |
| Window management | Drag by title bar, resize from the corner, minimize / maximize / close, reopen from the taskbar or desktop |
| Start menu | Pages, Guestbook, README, Keyboard Shortcuts, Language, Theme, CRT, Shut Down |
| Menus | File, Edit, View, Go, Help — with checkmarks, shortcuts, separators and keyboard navigation |
| Themes | Windows 98, Mac OS Classic, Y2K Chrome |
| CRT effect | Optional scanline + vignette overlay |
| Bilingual UI | English and Indonesian, persisted in `localStorage` |
| Guestbook | Local-only notes with validation, character limit and 30-entry cap |
| Visitor counter | Deterministic per browser session — decorative, not analytics |
| Extras | About-this-OS dialog, keyboard-shortcut dialog, toast notifications, shutdown screen, `noscript` fallback |

---

## Architecture

**No frameworks, no build step, no dependencies.** Plain HTML, CSS and ES modules served directly by GitHub Pages. There is no package.json, bundler, transpiler or runtime backend.

Content and chrome are deliberately separated:

```
HTML page  ->  js/pages/<page>.js  ->  mountPage()
                                         |
                    js/components.js  <--+-->  js/data.js    (content)
                    js/shell.js       <--+-->  js/i18n.js    (copy + translations)
                    js/app.js         <--+-->  localStorage  (preferences)
```

### Files

```
.
├── index.html              Home document
├── roadmap.html            Roadmap document
├── projects.html           Projects document
├── learning.html           Learning Log document
├── about.html              About document
├── css/
│   └── style.css           Tokens, shell, document styles, three themes, responsive rules
├── js/
│   ├── data.js             Single source of truth for all content and OS metadata
│   ├── i18n.js             English + Indonesian strings, including every OS label
│   ├── components.js       Pure render functions returning HTML strings
│   ├── shell.js            Desktop runtime: window manager, menus, themes, dialogs, guestbook
│   ├── app.js              Bootstrap, page detection, language switching, mount/render cycle
│   └── pages/
│       ├── home.js         Thin page mounts
│       ├── roadmap.js      Tabs + arrow-key handling + hash initialisation
│       ├── projects.js
│       ├── learning.js
│       └── about.js
├── assets/
│   ├── fonts/
│   │   ├── ms_sans_serif.woff2
│   │   ├── ms_sans_serif_bold.woff2
│   │   ├── ms-sans-serif-license.txt
│   │   └── ms-sans-serif-readme.txt
│   └── images/
│       └── favicon.svg     Hand-drawn 16×16 pixel monitor
├── .github/workflows/
│   └── deploy.yml          GitHub Pages deployment on push to main
├── PROMPT.md               Original content brief + updated design requirements
├── SKILLS.md               Maintainer's cheat sheet (Indonesian)
└── README.md               This file
```

### Rendering model

`components.js` contains no DOM access and no state. Every view is a function that takes data and returns an HTML string. `shell.js` owns the desktop state and event delegation; `app.js` owns language state and decides which page renderer to call. This keeps the content layer testable and makes the shell replaceable.

The live page state lives in a small object inside `shell.js`:

```js
{
  page, lang, theme, crt,
  minimized, maximized, closed,
  geometry, openMenu, startOpen,
  dialog, booted, counter
}
```

No virtual DOM and no reactive framework: `renderCurrentPage()` replaces the document body, then the shell refreshes taskbar labels, menu checkmarks, dialogs and footer.

---

## Pages

1. **Home** — hero, system-properties panel, current mission with honest progress, technology focus, latest learning, featured work.
2. **Roadmap** — progress summary (topics / completed / in progress / planned), Spring Boot and Svelte tabs, ten Spring Boot categories, 71 topics, per-topic status.
3. **Projects** — main projects, personal repositories, open-source contributions, with stack and concept chips.
4. **Learning Log** — dated entries grouped by month, tags, honest descriptions.
5. **About** — profile, site statistics, experience/focus chips, currently exploring, philosophy, contact links.

All five pages share the same shell markup and differ only in the document inside the window. The current page is marked on the desktop, in the Start menu, in the Go menu and in the taskbar.

---

## Content editing

All content is in `js/data.js`. Never hard-code content in `components.js` or a page script.

### Site metadata

```js
site: {
  brand: "fsdioOS",
  edition: "98",
  version: "4.10.1998",
  build: "2026.12.27",
  updated: "2026-12-27",
  copyright: "1998–2026",
  maxGuestbookEntries: 30,
  maxGuestbookLength: 280
}
```

When you change the site, bump `build` and `updated`; the footer and the About dialog read them.

### Roadmap

```js
roadmap.springBoot.push({
  id: "caching",
  title: "Caching",
  items: [
    { id: "cache-abstraction", title: "Spring Cache abstraction", status: "planned" }
  ]
});
```

Statuses are `completed`, `in-progress` and `planned`. Use them literally:

- `completed` only when there is working code you can point to.
- `in-progress` when you have started and can describe what is done.
- `planned` for everything else, including things you have only read about.

### Projects, repositories and learning notes

```js
projects.push({
  id: "new-project",
  title: "New Project",
  description: "One honest sentence about what it does.",
  technologies: ["Spring Boot", "PostgreSQL"],
  concepts: ["Transactions", "Caching"],
  status: "in-progress",
  url: "https://github.com/fsdio/new-project",
  icon: "window"
});
```

`learningLog.unshift({...})` keeps newest first:

```js
{
  date: "2026-12-27",
  title: "What I actually learned",
  description: "A specific note, not a slogan.",
  tags: ["springboot", "testing"]
}
```

Personal repositories and open-source contributions live in `personalRepos` and `openSourceContributions`; the About page statistics are computed from the data, not typed in by hand.

### Translations

All UI copy is in `js/i18n.js` under `en` and `id`. Both trees must have the same shape. Keys are grouped by feature (`nav`, `status`, `hero`, `mission`, `roadmap`, `project`, `learning`, `about`, `footer`, and the whole `os` tree for shell chrome).

Rules:

- Keep keys identical in both languages.
- Plain text only — no HTML in translation strings.
- Use `{count}`, `{page}`, `{theme}`, etc. as interpolation tokens.
- Authored content (project descriptions, roadmap topics, learning notes) stays in English in `data.js`; the UI chrome is fully bilingual.
- When adding a key used by a template, add it to both languages in the same commit.

---

## Shell behaviour

### Window

- Drag the title bar to move; the window cannot be dragged fully off the desktop.
- Resize with the bottom-right grip (desktop only).
- Minimize returns to the taskbar; click the taskbar task to restore.
- Maximize fills the desktop above the taskbar; the same button restores.
- Close hides the window, hides its taskbar button and shows a small "Window closed" hint with **Reopen window** and **Go to Home**.
- Clicking a menu or the Start button closes open menus.

### Keyboard

| Keys | Action |
| --- | --- |
| `Alt + 1…5` | Go to Home, Roadmap, Projects, Learning Log, About |
| `Alt + L` | Cycle language |
| `Alt + T` | Cycle theme |
| `Alt + H` | Open Keyboard Shortcuts |
| `Alt + M` | Minimize window |
| `Alt + X` | Close window |
| `Esc` | Close dialog, menu, Start menu or shutdown screen |
| `Tab` / `Shift + Tab` | Move focus; dialogs trap focus and restore it on close |
| `↑` / `↓` | Move through menu items |
| `←` / `→` | Move between roadmap tabs; `Home` / `End` jump to first/last |

Shortcuts are ignored while typing in an input, textarea or contenteditable element.

### Preferences and storage

| Key | Storage | Purpose |
| --- | --- | --- |
| `fsdio-lang` | localStorage | `en` or `id` |
| `fsdio-theme` | localStorage | `win98`, `mac`, `y2k` |
| `fsdio-crt` | localStorage | `on` or `off` |
| `fsdio-visitors` | localStorage | Counter value |
| `fsdio-visited` | sessionStorage | Prevents double-counting a session |
| `fsdio-guestbook` | localStorage | Guestbook entries |
| `fsdio-boot` | sessionStorage | Skips the boot screen after the first view in a tab |

All storage access is wrapped: private mode degrades to non-persistent preferences instead of throwing.

### Guestbook

The guestbook is intentionally local-only. Entries are stored in the visitor's browser; there is no server, no account and no moderation queue. That is stated in the dialog. Constraints: name and message required, 280-character message limit, 30 entries retained.

### Visitor counter

A deterministic decorative counter seeded from `site.counterBase` (1337) plus one increment per browser session. It is not analytics and it is not shared between visitors.

---

## Themes

Theme is applied as `data-theme` on `<html>` and persisted. All three themes share the same DOM and behaviour; only tokens and a few component overrides change.

- **Windows 98** — teal desktop, grey bevels, navy gradient title bars, pixel MS Sans Serif.
- **Mac OS Classic** — blue-grey checkered desktop, striped title bars, controls on the left, rounded bevels, grayscale progress.
- **Y2K Chrome** — purple starfield, chrome gradients, gradient title bar, candy progress fill.

**CRT effect** adds 1px scanlines and a vignette above the entire OS (not above dialogs? it sits at z-index 900, below shutdown and boot). It is off by default and respects `prefers-reduced-motion` for animations elsewhere.

All themes must keep body text at readable contrast; the document itself stays white paper in every skin.

---

## Styling notes

`css/style.css` is organised as:

1. Fonts and tokens
2. Reset and base
3. Boot screen
4. Desktop and icons
5. Windows, menus, status bars
6. Taskbar, Start menu, tray
7. Dialogs, toast, shutdown, CRT
8. Document content
9. Footer
10. Theme overrides
11. Responsive, motion, print

Key conventions:

- Use the tokens in `:root` (`--face`, `--bevel-out`, `--titlebar-bg`, `--select-bg`, …) rather than raw colours inside components.
- Bevels come from four `inset` shadows; pressed controls use `--bevel-in`.
- Windows use square corners in Win98 and Y2K; the Mac theme opts into rounded corners through tokens.
- Icons are 16×16 inline SVGs with `shape-rendering="crispEdges"` where appropriate.
- No external images, icon fonts or CSS frameworks.
- Custom scrollbars are styled for engines that expose classic scrollbars; overlay-scrollbar platforms simply hide them.

### Responsive behaviour

- **> 980px** — desktop icons on the left, a floating draggable window, full taskbar.
- **860–980px** — narrower window; document columns collapse.
- **≤ 760px** — the window becomes a full-screen "app": no dragging/resizing, title bar controls simplified, menu bar tightens its spacing, taskbar shrinks to Start, the window task, language, theme and show-desktop.
- **≤ 420px** — tighter padding, badges wrap, footer stacks.
- On touch, the desktop icon rail appears when the window is minimized or closed, so every destination is reachable without a mouse.
- `prefers-reduced-motion` disables marquee and entrance animations; the boot screen still dismisses quickly on a click, tap or key press.

---

## Accessibility

- Skip link to the document content, visible on focus.
- The desktop window is a labelled region; the current page is marked with `aria-current`.
- Dialogs use `role="dialog"`, `aria-modal`, labelled titles, focus trapping, `inert` on the background and focus restoration.
- Menus use `role="menu"`, `role="menuitem"`, `menuitemradio` with `aria-checked`, and support arrow keys.
- The Start menu and taskbar are keyboard reachable; the task button exposes `aria-pressed`.
- Form fields have real labels, inline error text and `aria-invalid`/`aria-describedby`.
- Live changes (language, theme, CRT, guestbook saved) are announced through a polite toast.
- `prefers-reduced-motion` is respected.
- The `noscript` panel exposes the name, role, GitHub, LinkedIn and links to all pages when JavaScript is unavailable.
- Colour is never the only signal: statuses use icon + label + colour.

---

## Local development

There is no build step. Serve the folder with any static server so ES modules and `localStorage` work:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Opening `index.html` directly with `file://` will not work reliably because ES modules and storage are restricted.

When editing:

1. Content → `js/data.js`.
2. Copy or translations → `js/i18n.js` (both languages).
3. Markup/rendering → `js/components.js`.
4. Shell behaviour → `js/shell.js`.
5. Page wiring → `js/pages/<page>.js` and `js/app.js`.
6. Visual tokens → `css/style.css`.

Keep `js/data.js` free of markup and `components.js` free of event listeners.

---

## Deployment

GitHub Pages, repository root, `main` branch. `.github/workflows/deploy.yml` uploads the whole repository as a static artifact on every push to `main`.

- All links are relative (`index.html`, `projects.html`, …), so the site works at `https://fsdio.github.io/` and in a subpath.
- No server-side rendering, rewrites or environment variables.
- No CNAME; the default `fsdio.github.io` domain is used.
- Push to `main` to deploy. There is no staging build.

---

## Quality checklist

Before pushing:

- [ ] All five pages load with no console errors.
- [ ] Both languages render every label; no raw keys or `undefined`.
- [ ] All three themes keep text readable and buttons aligned.
- [ ] 390px, 820px and 1440px widths have no horizontal overflow.
- [ ] Keyboard: skip link, menus, dialogs, Start menu, roadmap tabs, Escape.
- [ ] Guestbook saves, rejects empty fields, enforces the limit and survives reload.
- [ ] Boot screen appears on first load and is skipped afterwards in the same tab.
- [ ] Preferences persist after navigation and reload.
- [ ] `README.md` and `PROMPT.md` still describe what the code does.
- [ ] The only binary assets are the two licensed font files; the favicon is SVG.

---

## Credits and licensing

- **98.css** — MIT, © 2020 Jordan Scales. Used as a visual and structural reference for Win98 bevels and spacing. No 98.css stylesheet is loaded at runtime; its font files are vendored here.
- **Pixelated MS Sans Serif** — by “lou” (Fontstruct), licensed **CC BY-SA 3.0**. Files and the original license/readme are in `assets/fonts/`.
  - Fontstruct: https://fontstruct.com/fontstructions/show/1384746
  - License: https://creativecommons.org/licenses/by-sa/3.0/
- **Icons and favicon** — hand-drawn inline SVG by Rahmat Sunjani. No third-party icon set.
- **Site content and code** — © 1998–2026 Rahmat Sunjani, unless noted above.

If you reuse the font files, keep the attribution and share-alike terms. If you reuse the shell, a link back is appreciated but not required.

---

## Known limitations

- The guestbook is per-browser; entries are not visible to other visitors.
- The visitor counter is decorative and not shared.
- Authored content in `data.js` is English-only; only the shell and UI copy are bilingual.
- The site deliberately ships one window. Opening a second document navigates to that page instead of spawning another window.
- No custom 404 page; GitHub Pages handles unknown paths.
