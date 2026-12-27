# fsdioOS 98 — Engineering Roadmap Portfolio

This is the content and behaviour brief for **fsdioOS 98**, a personal engineering portfolio presented as a classic desktop operating system.

The project began as a brief for a simple roadmap portfolio. In December 2026 the visual direction was deliberately revised: the content stays honest and developer-focused, while the interface now emulates Windows 98, classic Mac OS and Y2K-era web design. This brief reflects that revision; `README.md` and `SKILLS.md` document the implementation in detail.

## IMPORTANT RULES

1. **First inspect the entire existing project before modifying anything.**

   * Identify the current framework and version.
   * Identify the current routing structure.
   * Identify the current styling approach.
   * Identify existing reusable components.
   * Identify the current build/deployment configuration.
   * Identify what can be reused instead of rewritten.
   * Do not blindly replace the existing architecture.

2. **Preserve the existing technology stack unless there is a strong technical reason to change it.**

3. The website must remain **simple and maintainable**.

   * No unnecessary animations.
   * No unnecessary dependencies.
   * No CMS.
   * No database.
   * No authentication.
   * No backend.
   * No image-heavy design.
   * No unnecessary API calls.
   * No over-engineering.

4. **No raster images.**

   * Do not create photos, stock images, textures or decorative illustrations.
   * Icons, window controls and the favicon are hand-drawn SVG.
   * The only binary assets allowed are the licensed pixel-font files in `assets/fonts/`.
   * Do not add external icon fonts, image CDNs or sprite sheets.

5. The website is primarily a **learning progress tracker + developer portfolio**, not a marketing website.

6. The website must support deployment to:

   `https://USERNAME.github.io/`

   Therefore, the implementation must correctly handle GitHub Pages static hosting.

---

# PRIMARY GOAL

Transform the current project into a personal engineering website with these five primary pages:

1. Home
2. Roadmap
3. Projects
4. Learning Log
5. About

The website should communicate:

> "This is my engineering journey. I am continuously learning, implementing, documenting, and improving."

The website should not pretend that everything is already mastered.

Progress should be represented honestly using statuses such as:

* Completed
* In Progress
* Planned

---

# PAGE 1 — HOME

Create a clean landing page.

## Hero

Show:

* Name
* Role
* Short professional description
* Current learning focus
* Links to Roadmap and GitHub

Example structure:

```text
RAHMAT SUNJANI

Backend Engineer

Building things,
understanding how they work.

Java • Spring Boot • Svelte • Enterprise Backend

[ View Roadmap ] [ GitHub ]
```

Do not use a large profile image.

---

## Current Mission

Create a prominent but simple section:

```text
CURRENT MISSION

Master Spring Boot through
hands-on enterprise projects.

Progress
████████████░░░░░░░░ 62%

Started: August 2026
```

The progress value must come from centralized data rather than being duplicated throughout the application.

---

## Technology Focus

Show a concise list of technologies.

Example:

```text
CORE

Java
Spring Boot
Jooby
Svelte
PostgreSQL
REST
SOAP
LDAP
Docker
CI/CD
```

Do not display dozens of technologies just for appearance.

---

## Latest Progress

Display the latest learning milestones.

Example:

```text
RECENTLY LEARNED

✓ Spring MVC
✓ Dependency Injection
→ Spring Data JPA

[ View Learning Log ]
```

---

## Featured Projects

Display a small number of projects.

Each project should contain:

* Project name
* Technologies
* Short description
* Main concept
* GitHub link
* Detail link

---

# PAGE 2 — ROADMAP

This is the **main page of the website**.

The roadmap should be the central learning navigation.

Provide tabs or sections for:

* Spring Boot
* Svelte
* Optional future technologies

Do not implement unnecessary complex visualization.

A clean vertical roadmap/timeline is preferred.

---

# SPRING BOOT ROADMAP

Organize the roadmap into conceptual groups.

## Spring Core

* IoC / Dependency Injection
* ApplicationContext
* Bean lifecycle
* Component scanning
* Configuration
* Profiles
* ConfigurationProperties

## Spring Web

* Spring MVC
* Controller
* Request / Response
* DTO
* Validation
* Exception Handling
* REST API design

## Data

* Spring Data JPA
* Hibernate fundamentals
* Repository
* Entity mapping
* Transactions
* Flyway
* Query optimization

## Security

* Authentication
* Authorization
* Password hashing
* SecurityFilterChain
* JWT
* Role-based access
* OAuth2
* OIDC

## Integration

* REST Client
* RestClient
* HTTP Interface
* SOAP
* LDAP
* Kafka
* External service integration

## Resilience

* Timeout
* Retry
* Circuit Breaker
* Idempotency
* Error handling

## Async

* @Async
* CompletableFuture
* Scheduling
* Background processing
* Event-driven architecture

## Testing

* JUnit
* Mockito
* Controller testing
* Integration testing
* Testcontainers

## Observability

* Logging
* Structured logging
* Actuator
* Metrics
* OpenTelemetry
* Distributed tracing
* Trace ID

## Deployment

* Docker
* Docker Compose
* CI/CD
* Kubernetes
* OKD

---

# STATUS SYSTEM

Every roadmap item must support:

```text
completed
in-progress
planned
```

Use visual indicators:

```text
✓ Completed
→ In Progress
○ Planned
```

Do not hardcode roadmap status inside multiple components.

Use a centralized data structure.

Example conceptual structure:

```javascript
{
  id: "spring-mvc",
  title: "Spring MVC",
  category: "Spring Web",
  status: "completed",
  githubUrl: "...",
  projectUrl: "...",
  description: "...",
  concepts: [...]
}
```

This allows the roadmap to become data-driven.

---

# ROADMAP DETAIL

When a roadmap item is clicked, show a detail page or detail section.

Example:

```text
ROADMAP
/
SPRING BOOT
/
SECURITY
/
JWT AUTHENTICATION

Status
✓ Completed

Objective

Understand JWT authentication
with Spring Security.

Concepts

• Authentication
• Authorization
• SecurityFilterChain
• JWT
• Role-based access

Implementation

[ View GitHub ]

Related Project

[ Authentication Lab ]
```

Do not create pages manually for every topic.

Create a reusable roadmap-detail mechanism driven by data.

---

# PAGE 3 — PROJECTS

This page showcases actual implementations.

Important distinction:

**Roadmap = what I am learning.**

**Projects = what I built.**

Create a clean project grid/list.

Initial example projects:

## Authentication Lab

Technology:

* Spring Boot
* Spring Security
* Svelte
* PostgreSQL

Concepts:

* Authentication
* Authorization
* JWT
* Role management

---

## Integration Hub

Technology:

* Spring Boot
* REST
* SOAP
* LDAP

Concepts:

* External API integration
* Legacy SOAP integration
* LDAP
* Error handling

---

## Transaction System

Technology:

* Spring Boot
* PostgreSQL
* JPA

Concepts:

* Transaction management
* Rollback
* Business rules
* Persistence

Projects should be data-driven.

Example:

```javascript
{
  id: "authentication-lab",
  title: "Authentication Lab",
  description: "...",
  technologies: [
    "Spring Boot",
    "Spring Security",
    "Svelte",
    "PostgreSQL"
  ],
  concepts: [
    "JWT",
    "Authentication",
    "Authorization"
  ],
  githubUrl: "...",
  status: "completed"
}
```

---

# PAGE 4 — LEARNING LOG

This is an engineering journal, not a traditional blog.

Display milestones chronologically.

Example:

```text
AUGUST 2026

20 AUG

Started Spring Boot Roadmap

Created the initial Spring Boot
learning environment and roadmap.

#springboot #learning


22 AUG

Understanding IoC

Learned how Spring ApplicationContext
manages application beans.

#spring-core #ioc


25 AUG

Spring MVC

Implemented the first REST API
and compared the request lifecycle
with Jooby.

#spring-mvc #backend
```

Keep entries concise.

The learning log should be easy to update.

Use centralized data.

Example:

```javascript
{
  date: "2026-08-20",
  title: "Started Spring Boot Roadmap",
  description: "...",
  tags: ["springboot", "learning"]
}
```

---

# PAGE 5 — ABOUT

Keep this page professional but personal.

Content:

```text
ABOUT

I'm Rahmat Sunjani,
a Backend Engineer focused on
building and understanding
enterprise backend systems.
```

Include:

## Experience / Focus

* Java
* Backend Engineering
* REST API
* SOAP
* LDAP
* PostgreSQL
* Docker
* CI/CD
* Enterprise Integration

## Currently Exploring

* Spring Boot
* Svelte
* Event-driven architecture
* Observability
* Cloud-native deployment

Include links:

* GitHub
* LinkedIn
* CV

Add a short engineering philosophy:

```text
I don't want to just know
how to use a framework.

I want to understand
why it works.
```

---

# DESIGN DIRECTION

The portfolio is presented as **fsdioOS 98**: a friendly, slightly tongue-in-cheek classic desktop that contains a serious engineering journal.

Use a:

* Windows 95/98 and classic Mac OS inspired desktop shell
* old-web / indie-web (Y2K) aesthetic: marquee, badges, counters, visible file paths, under-construction strip
* pixel UI typography, hard 1px bevels, square windows and dense information
* three coordinated skins — Windows 98, Mac OS Classic, Y2K Chrome
* content-first documents inside a decorative shell

Think:

```text
Windows 98 Explorer
+
a 1998 personal homepage
+
a plain-text engineering notebook
```

Do not copy screenshots, proprietary Microsoft/Apple artwork or raster icon sets. Rebuild the language with CSS bevels, tokens and hand-drawn SVG.

The shell is decoration, but it must behave: windows move and resize, menus open, dialogs trap focus, preferences persist.

---

# UI RULES

## Desktop shell

The site is one desktop containing five documents.

* **Boot screen** on first load per tab: BIOS lines, progress bar, skip on key/tap/click. Must not replay on every navigation.
* **Desktop**: wallpaper, a rail of seven icons (five pages, Guestbook, README/About OS), watermark. Icons must be keyboard reachable.
* **Application window**: title bar with page icon/path and minimise/maximise/close; menu bar (File, Edit, View, Go, Help); document body; status bar with file path, `Ready` and visitor counter.
* **Window management**: drag by the title bar, resize from the corner, clamp to the desktop, minimise/restore via taskbar, close to a small reopen hint.
* **Menus**: real `role="menu"` items with checkmarks for the active theme/language, separators, shortcuts and arrow-key navigation.
* **Start menu**: grouped Programs / Documents / Settings entries, active page marker, language, theme, CRT toggle and Shut Down.
* **Taskbar**: Start button, task button with pressed state, tray language/theme/counter, clock.
* **Dialogs**: About fsdioOS, Guestbook and Keyboard Shortcuts share one modal system with `role="dialog"`, labelled title, focus trap, `inert` background and focus restoration.
* **Feedback**: polite toast for language/theme/CRT/guestbook changes; form errors use `role="alert"`.
* **Shut down**: full-screen "safe to turn off" panel with restart/back-to-desktop actions.
* **Keyboard**: `Alt+1…5` pages, `Alt+L` language, `Alt+T` theme, `Alt+H` shortcuts, `Alt+M` minimise, `Alt+X` close, `Esc` dismiss. Ignore shortcuts while typing.
* **Persistence**: language, theme, CRT, counter and guestbook in storage; wrap every access in try/catch.

## Typography

* Self-hosted **Pixelated MS Sans Serif** for the shell, labels, buttons, menus and table chrome.
* Verdana (or a local system fallback) for document body text; keep it readable at 13px.
* Lucida Console / monospace for file paths, statuses, counters, metadata and code.
* Do not load fonts from a CDN. Keep the font license files beside the binaries.

## Colors

* Windows 98 palette: `#c0c0c0` face, white highlight, `#808080`/black shadow, `#000080` selection, teal `#008080` desktop.
* The document itself stays white paper with black text in every theme.
* Mac and Y2K skins override tokens only; do not fork markup.
* Status colours: green completed, amber in progress, grey planned — always paired with an icon and a text label.
* Colour must never be the only signal.

## Layout

* One desktop, one document window at a time, one taskbar.
* Documents use group boxes/sections with visible headings, not modern rounded cards.
* Comfortable line-height inside documents; dense but legible chrome.
* Desktop: floating window. Mobile: full-screen window with a simplified title bar.
* Motion is limited to boot, marquee, dialog entrance and toast; respect `prefers-reduced-motion`.
* Visual effects must be CSS/SVG only: no image textures.

## Assets and attribution

* Inline SVG icons (16×16) and one SVG favicon; no raster assets.
* Credit 98.css (MIT, Jordan Scales) as the design reference and Pixelated MS Sans Serif ("lou", CC BY-SA 3.0) in the README and About dialog.
* Keep font license files in `assets/fonts/`.

---

# RESPONSIVE DESIGN

The website must work well on desktop, laptop, tablet and mobile.

* **Desktop > 980px**: icon rail, floating draggable/resizable window, full menu bar and taskbar.
* **860–980px**: narrower window, stacked document columns, icon rail retained.
* **≤ 760px**: the window fills the viewport, dragging/resizing is disabled, maximise is hidden, the menu bar tightens its spacing and the taskbar is condensed.
* **≤ 420px**: tighter padding, wrapping badges, stacked footer.
* On mobile the desktop icon grid reappears when the window is minimised or closed, so every page is reachable.
* The roadmap, tables and progress bars must remain readable at 390px.
* No horizontal scrolling at any width.

---

# GITHUB PAGES REQUIREMENTS

This is critical.

The website will be deployed to:

```text
https://USERNAME.github.io/
```

Make sure the project works correctly under GitHub Pages.

## Requirements

1. Static deployment must work.

2. Do not require a backend server.

3. Do not depend on server-side rendering at runtime.

4. Use relative asset paths; do not assume a framework base path.

5. Assets must resolve correctly when hosted through GitHub Pages.

6. Internal links must not assume `/` is always the deployment root.

7. Ensure direct navigation to pages does not result in broken asset paths.

8. Ensure the static files can be deployed to GitHub Pages without a build step.

9. Provide a GitHub Actions workflow if the existing project does not already have one.

10. Do not introduce unnecessary hosting infrastructure.

---

# CONTENT ARCHITECTURE

Centralize website content.

Do not scatter roadmap/project/log data across UI components.

The implemented structure is framework-free:

```text
index.html, roadmap.html, projects.html, learning.html, about.html
css/style.css          tokens, shell, documents, themes, responsive rules
js/data.js             all content + OS metadata
js/i18n.js             English and Indonesian strings
js/components.js       pure render functions returning HTML strings
js/shell.js            desktop state, window manager, menus, dialogs, storage
js/app.js              page detection, language state, mount/render cycle
js/pages/<page>.js     thin per-page mounts; roadmap owns tabs + hash
assets/fonts/          licensed pixel fonts
assets/images/         SVG favicon
```

Do not reintroduce a `src/` framework layout or a build step. Content must stay in `js/data.js`; chrome must stay out of page HTML.

---

# IMPORTANT ARCHITECTURAL PRINCIPLE

Do NOT create excessive components.

In this vanilla codebase a "component" is a render function in `js/components.js`, not a framework component. A function should exist because:

* it is reused,
* it has meaningful behaviour,
* or it represents a meaningful UI concept (window chrome, group box, status badge, progress bar, project card).

Do not create components such as:

```text
SmallText
TinyCard
SmallIcon
GenericWrapper
SimpleBox
```

unless they actually provide value.

Prefer clear components such as:

```text
RoadmapSection
RoadmapItem
ProjectCard
LearningEntry
ProgressBar
Navigation
```

---

# ACCESSIBILITY

Implement:

* semantic HTML and a skip link to the document
* keyboard navigation for menus, Start menu, taskbar, dialogs and roadmap tabs
* visible focus states on every interactive control
* dialog focus trap, `aria-modal`, `inert` background and focus restoration
* `role="menu"`/`menuitem`/`menuitemradio` with `aria-checked`
* `aria-current="page"` for the active page
* labelled form fields, `aria-describedby`, `aria-invalid` and `role="alert"` errors
* sufficient text contrast in all three themes; status is never colour-only
* reduced-motion support for boot, marquee, dialog and toast animations
* a `<noscript>` fallback that still exposes the name, role and links to all pages

---

# PERFORMANCE

Keep the site lightweight.

Avoid:

* unnecessary JavaScript
* unnecessary libraries or CDNs
* large assets or raster images
* runtime API calls for static content
* duplicate render paths

The HTML shells are static. Documents are rendered from `js/data.js` into the window body on load; there is no server and no build step. Fonts are self-hosted and preloaded, and SVG icons replace an icon font.

---

# SEO / METADATA

Add appropriate:

* page titles
* descriptions
* canonical metadata if appropriate
* Open Graph metadata
* favicon
* basic social preview metadata

Do not over-engineer SEO.

---

# DEVELOPMENT PROCESS

Before modifying files:

1. Inspect the current repository.
2. Identify framework and build system.
3. Identify existing routes/components/styles.
4. Identify GitHub Pages compatibility.
5. Identify reusable code.
6. Create a concise refactoring plan.
7. Then implement the refactor.

Do not delete working functionality without understanding it first.

---

# QUALITY CHECK

After implementation:

1. Run the project's formatter.
2. Run linting if available.
3. Run tests if available.
4. Confirm there is no build step or `package.json`.
5. Verify the static files load directly over HTTP.
6. Verify GitHub Pages base path and relative links.
7. Verify all internal links.
8. Verify assets.
9. Verify mobile layout.
10. Verify there are no console errors.

If something is broken, fix it before considering the task complete.

---

# LICENSING / ATTRIBUTION

Surface attribution in `README.md`, this document and the About dialog:

* **98.css** — MIT, © 2020 Jordan Scales. Design/structural reference only; no stylesheet is loaded at runtime.
* **Pixelated MS Sans Serif** — by "lou" (Fontstruct), **CC BY-SA 3.0**. Keep `ms-sans-serif-license.txt` and `ms-sans-serif-readme.txt` in `assets/fonts/`.
* **Icons and favicon** — original hand-drawn SVG.
* **Code and content** — © 1998–2026 Rahmat Sunjani.

Do not add an asset whose license cannot be attributed in the repository.

---

# FINAL DELIVERABLE

The final result should feel like:

```text
A personal engineering journey
that happens to be a portfolio,
running inside a 1998 desktop.
```

It should be:

* simple to maintain (no build, no dependencies)
* technical and honest
* playful in appearance, serious in content
* responsive and accessible
* static-hosting friendly
* easy to update from one data file
* focused on progress

Most importantly:

**Do not let the shell become decoration that hides the work.** The OS metaphor is allowed to be elaborate only because it stays usable, accessible and honest. If a visual effect makes the roadmap harder to read, remove it.

The purpose is to make learning progress visible and motivate continuous engineering practice.

The website should make it easy for someone to:

```text
Discover me
    ↓
See what I am learning
    ↓
Explore the roadmap
    ↓
Open a project
    ↓
Read the implementation
    ↓
Visit GitHub
```

Before finishing, provide a concise summary of:

* what was changed,
* what existing code was reused,
* what architecture was chosen,
* how GitHub Pages deployment works,
* and how future roadmap/project/learning data should be added.
