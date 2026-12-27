import DATA from './data.js';
import I18N from './i18n.js';

/* =========================================================================
   LANGUAGE + TEXT
   ========================================================================= */

let currentLang = 'en';

export function setLang(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
}

export function getLang() {
  return currentLang;
}

export function t(keyPath, vars) {
  const keys = String(keyPath).split('.');
  let value = I18N[currentLang];
  for (const key of keys) {
    if (value == null) return keyPath;
    value = value[key];
  }
  if (typeof value !== 'string') return keyPath;
  if (vars) {
    value = value.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );
  }
  return value;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}

export function formatDateTime(isoStr) {
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

export function groupLearningByMonth(entries) {
  const groups = {};
  for (const entry of entries) {
    const date = new Date(entry.date + 'T00:00:00');
    const key = date.toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
      year: 'numeric', month: 'long'
    });
    if (!groups[key]) groups[key] = [];
    groups[key].push(entry);
  }
  return groups;
}

/* =========================================================================
   PIXEL ICONS (hand-drawn SVG, no image files)
   ========================================================================= */

const ICONS = {
  computer: '<rect x="1" y="1" width="14" height="11" fill="#c0c0c0"/><path d="M1 1h14v11H1z" fill="none" stroke="#000"/><rect x="2" y="2" width="12" height="8" fill="#006d6d"/><rect x="3" y="3" width="4" height="1" fill="#7fffd4"/><rect x="3" y="5" width="8" height="1" fill="#00d0b0"/><rect x="3" y="7" width="5" height="1" fill="#fff"/><rect x="5" y="12" width="6" height="2" fill="#808080"/><rect x="3" y="14" width="10" height="1" fill="#c0c0c0" stroke="#000"/>',
  map: '<path d="M1 3l4-2 6 2 4-2v12l-4 2-6-2-4 2z" fill="#f2e8c0" stroke="#000"/><path d="M5 1v12M11 3v12" stroke="#a08040"/><path d="M3 10c2-3 3 1 5-2s3-1 5-3" fill="none" stroke="#c00000" stroke-dasharray="1 1"/><circle cx="10" cy="5" r="1" fill="#000080"/><path d="M4 4h1M4 6h1M8 8h1M8 10h1" stroke="#806030"/>',
  folder: '<path d="M1 4h5l1 1h8v9H1z" fill="#f5cf3d" stroke="#000"/><path d="M1 4h5l1 1H1z" fill="#ffe680" stroke="#000"/><rect x="2" y="7" width="12" height="6" fill="#ffe680" stroke="#000"/><path d="M2 7h12" stroke="#fff" stroke-opacity=".6"/>',
  book: '<rect x="2" y="2" width="11" height="12" fill="#800040" stroke="#000"/><rect x="5" y="2" width="8" height="12" fill="#a8005c" stroke="#000"/><rect x="6" y="4" width="6" height="1" fill="#fff"/><rect x="6" y="6" width="4" height="1" fill="#fff"/><rect x="6" y="11" width="5" height="1" fill="#ffd0e8"/><rect x="3" y="3" width="1" height="10" fill="#ffb0d0"/>',
  idcard: '<rect x="1" y="3" width="14" height="10" fill="#f4f4f4" stroke="#000"/><rect x="2" y="4" width="4" height="5" fill="#0a246a"/><rect x="3" y="5" width="2" height="2" fill="#c0c0c0"/><rect x="3" y="8" width="2" height="1" fill="#fff"/><rect x="7" y="5" width="6" height="1" fill="#000"/><rect x="7" y="7" width="5" height="1" fill="#808080"/><rect x="7" y="9" width="4" height="1" fill="#808080"/><rect x="2" y="11" width="11" height="1" fill="#0a246a"/>',
  note: '<rect x="2" y="1" width="10" height="14" fill="#fff" stroke="#000"/><rect x="4" y="4" width="6" height="1" fill="#000"/><rect x="4" y="6" width="6" height="1" fill="#808080"/><rect x="4" y="8" width="4" height="1" fill="#808080"/><path d="M10 9l3 3-2 2-3-3z" fill="#f5cf3d" stroke="#000"/><path d="M10 9l1 1-2 2-1-1z" fill="#fff"/><path d="M13 12l1 1-1 1-1-1z" fill="#c0c0c0" stroke="#000"/>',
  doc: '<path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#000"/><path d="M10 1v3h3" fill="#c0c0c0" stroke="#000"/><rect x="4" y="5" width="7" height="1" fill="#000080"/><rect x="4" y="7" width="6" height="1" fill="#808080"/><rect x="4" y="9" width="6" height="1" fill="#808080"/><rect x="4" y="11" width="4" height="1" fill="#808080"/>',
  theme: '<rect x="2" y="2" width="6" height="6" fill="#000080"/><rect x="8" y="2" width="6" height="6" fill="#008080"/><rect x="2" y="8" width="6" height="6" fill="#ffcc00"/><rect x="8" y="8" width="6" height="6" fill="#a000a0"/><rect x="2" y="2" width="12" height="12" fill="none" stroke="#000"/><rect x="4" y="4" width="2" height="2" fill="#fff" fill-opacity=".8"/>',
  logo: '<path d="M2 3l5-2v6H2z" fill="#ff3b30"/><path d="M8 1l6-2v8H8z" fill="#3ad900"/><path d="M2 9h5v6l-5-2z" fill="#00a8ff"/><path d="M8 9h6v8l-6-2z" fill="#ffcc00"/><path d="M2 3l5-2v6H2zM8 1l6-2v8H8zM2 9h5v6l-5-2zM8 9h6v8l-6-2z" fill="none" stroke="#000"/>',
  star: '<path d="M8 1l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffcc00" stroke="#000"/>',
  power: '<rect x="2" y="2" width="12" height="12" fill="#c00000" stroke="#000"/><circle cx="8" cy="8" r="4" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M8 4v4" stroke="#fff" stroke-width="1.5"/>',
  question: '<rect x="1" y="1" width="14" height="14" fill="#ffcc00" stroke="#000"/><path d="M6 6c0-2 4-2 4 0 0 1-2 1-2 3" fill="none" stroke="#000" stroke-width="1.5"/><rect x="7" y="11" width="2" height="2" fill="#000"/>',
  desktop: '<rect x="1" y="2" width="14" height="10" fill="#008080" stroke="#000"/><rect x="2" y="3" width="12" height="8" fill="#00a0a0"/><rect x="6" y="12" width="4" height="1" fill="#808080"/><rect x="4" y="13" width="8" height="1" fill="#c0c0c0" stroke="#000"/>',
  source: '<path d="M6 4L2 8l4 4M10 4l4 4-4 4" fill="none" stroke="#000" stroke-width="1.5"/>',
  key: '<circle cx="5" cy="11" r="3" fill="#e0c060" stroke="#000"/><path d="M7 9l6-6M11 3l2 2M9 5l2 2" fill="none" stroke="#000"/>',
  globe: '<circle cx="8" cy="8" r="6.5" fill="#2c7cd6" stroke="#000"/><path d="M1.5 6h13M1.5 10h13" stroke="#9fe4ff"/><path d="M8 1.5v13" stroke="#9fe4ff"/><path d="M3 4h3v2H4v2h2v2H3zM10 4h3v3h-2v3h-1z" fill="#3ad900" stroke="#1a5a00"/><path d="M2 7c3 2 8 2 12 0" fill="none" stroke="#ffffff" stroke-opacity=".55"/>',
  floppy: '<rect x="1" y="1" width="14" height="14" fill="#404080" stroke="#000"/><rect x="4" y="1" width="8" height="5" fill="#c0c0c0" stroke="#000"/><rect x="5" y="2" width="3" height="3" fill="#808080"/><rect x="3" y="8" width="10" height="6" fill="#e0e0e0" stroke="#000"/><rect x="4" y="9" width="8" height="1" fill="#808080"/>'
};

const CONTROL_ICONS = {
  minimize: '<svg viewBox="0 0 8 8" width="8" height="8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><rect x="1" y="5" width="4" height="1" fill="currentColor"/><rect x="2" y="4" width="4" height="1" fill="currentColor"/></svg>',
  maximize: '<svg viewBox="0 0 8 8" width="8" height="8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path d="M1 1h6v6H1z" fill="none" stroke="currentColor"/><rect x="1" y="1" width="6" height="1" fill="currentColor"/></svg>',
  restore: '<svg viewBox="0 0 8 8" width="8" height="8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path d="M1 3h4v4H1z" fill="none" stroke="currentColor"/><path d="M3 1h4v4" fill="none" stroke="currentColor"/></svg>',
  close: '<svg viewBox="0 0 8 8" width="8" height="8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" stroke-width="1.2"/></svg>'
};

export function icon(name, size = 32, className = '') {
  const body = ICONS[name] || ICONS.doc;
  return `<svg class="pixel-icon ${className}" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${body}</svg>`;
}

export function controlIcon(name) {
  return CONTROL_ICONS[name] || CONTROL_ICONS.close;
}

const PAGE_FILE = {
  home: 'index.html',
  roadmap: 'roadmap.html',
  projects: 'projects.html',
  learning: 'learning.html',
  about: 'about.html'
};

const PAGE_ICON = {
  home: 'computer',
  roadmap: 'map',
  projects: 'folder',
  learning: 'book',
  about: 'idcard'
};

const PAGE_INDEX = { home: 1, roadmap: 2, projects: 3, learning: 4, about: 5 };

export function pageFile(page) {
  return PAGE_FILE[page] || PAGE_FILE.home;
}

/* =========================================================================
   SMALL UI PIECES
   ========================================================================= */

export function renderStatusBadge(status) {
  const map = {
    completed: { cls: 'completed', glyph: '✓', label: t('status.completed') },
    'in-progress': { cls: 'in-progress', glyph: '→', label: t('status.inProgress') },
    planned: { cls: 'planned', glyph: '○', label: t('status.planned') }
  };
  const s = map[status] || map.planned;
  return `<span class="badge badge--${s.cls}" data-status="${s.cls}"><span class="badge__glyph" aria-hidden="true">${s.glyph}</span>${s.label}</span>`;
}

export function renderProgress(percent, label) {
  const value = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
  return `<div class="progress" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(label || String(value) + '%')}">
    <span class="progress__fill" style="width:${value}%"></span>
    <span class="progress__text">${value}%</span>
  </div>`;
}

export function renderCounter(value) {
  const digits = String(Math.max(0, Number(value) || 0)).padStart(6, '0');
  return `<span class="counter" aria-hidden="true">${digits.split('').map((d) => `<span class="counter__digit">${d}</span>`).join('')}</span>`;
}

function groupbox(id, title, body, extra = '', className = '') {
  return `<section class="groupbox ${className}" ${id ? `aria-labelledby="${id}-title"` : ''}>
    <h2 class="groupbox__title" ${id ? `id="${id}-title"` : ''}>${title}</h2>
    ${extra}
    ${body}
  </section>`;
}

function propRow(label, value) {
  return `<div class="props__row"><dt>${label}</dt><dd>${value}</dd></div>`;
}

export function renderMarquee() {
  const items = [
    t('marquee.welcome'),
    t('marquee.bestViewed'),
    t('marquee.guestbook'),
    t('marquee.plainHtml'),
    t('marquee.y2k')
  ];
  const seq = items.map((item) => `<span class="marquee__item"><span aria-hidden="true">★</span> ${escapeHtml(item)} <span aria-hidden="true">★</span></span>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${seq}${seq}</div></div>`;
}

export function renderWebBadges() {
  return `<ul class="webbadges">
    <li class="webbadge webbadge--html"><span>${escapeHtml(t('footer.badges.plainHtml'))}</span></li>
    <li class="webbadge webbadge--nojs"><span>${escapeHtml(t('footer.badges.noFrameworks'))}</span></li>
    <li class="webbadge webbadge--pages"><span>★<br>${escapeHtml(t('footer.badges.githubPages'))}</span></li>
  </ul>`;
}

/* =========================================================================
   CONTENT: HOME
   ========================================================================= */

export function renderHero() {
  const p = DATA.profile;
  const m = DATA.profile.mission;
  return `<section class="doc-hero" aria-labelledby="hero-name">
    <div class="doc-hero__text">
      <p class="prompt">${escapeHtml(t('hero.prompt'))}<span class="caret" aria-hidden="true"></span></p>
      <h1 class="doc-hero__name" id="hero-name">${escapeHtml(p.name)}</h1>
      <p class="doc-hero__role">${escapeHtml(p.role)}</p>
      <p class="doc-hero__desc">${escapeHtml(p.description)}</p>
      <p class="doc-hero__focus">${escapeHtml(p.focus)}</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="roadmap.html">${escapeHtml(t('hero.buttons.roadmap'))}</a>
        <a class="btn" href="projects.html">${escapeHtml(t('hero.buttons.projects'))}</a>
        <a class="btn" href="${p.links.githubUrl}" target="_blank" rel="noopener">${escapeHtml(t('hero.buttons.github'))}</a>
      </div>
    </div>
    <aside class="props panel" aria-labelledby="hero-props-title">
      <h2 class="panel__title" id="hero-props-title">${escapeHtml(t('hero.properties.title'))}</h2>
      <dl class="props__list">
        ${propRow(t('hero.properties.user'), escapeHtml(p.name))}
        ${propRow(t('hero.properties.role'), escapeHtml(p.role))}
        ${propRow(t('hero.properties.focus'), 'Spring Boot')}
        ${propRow(t('hero.properties.mission'), escapeHtml(m.title))}
        ${propRow(t('hero.properties.progress'), renderProgress(m.progress, t('mission.progressLabel')))}
        ${propRow(t('hero.properties.since'), escapeHtml(m.started))}
        ${propRow(t('hero.properties.status'), `<span class="status-online"><span class="status-online__dot" aria-hidden="true"></span>${escapeHtml(t('hero.properties.online'))}</span>`)}
      </dl>
    </aside>
  </section>`;
}

export function renderMission() {
  const m = DATA.profile.mission;
  return groupbox('mission', escapeHtml(t('mission.title')), `
    <p class="lead">${escapeHtml(m.title)}</p>
    ${renderProgress(m.progress, t('mission.progressLabel'))}
    <div class="meta-row">
      <span class="meta">${escapeHtml(t('mission.started'))}: <strong>${escapeHtml(m.started)}</strong></span>
      ${renderStatusBadge('in-progress')}
    </div>
    <p class="hint">${escapeHtml(t('mission.hint'))}</p>
  `);
}

export function renderTechFocus() {
  const chips = DATA.profile.techStack
    .map((tech) => `<li class="chip">${escapeHtml(tech)}</li>`)
    .join('');
  return groupbox('tech', escapeHtml(t('tech.title')), `
    <p class="hint">${escapeHtml(t('tech.hint'))}</p>
    <ul class="chips">${chips}</ul>
  `);
}

export function renderLearningEntry(entry) {
  return `<article class="entry">
    <time class="entry__date" datetime="${escapeHtml(entry.date)}">${formatDate(entry.date)}</time>
    <div class="entry__body">
      <h3 class="entry__title">${escapeHtml(entry.title)}</h3>
      <p class="entry__desc">${escapeHtml(entry.description)}</p>
      <ul class="tags">${entry.tags.map((tag) => `<li class="tag">#${escapeHtml(tag)}</li>`).join('')}</ul>
    </div>
  </article>`;
}

export function renderRecentLearning(limit = 3) {
  const entries = DATA.learningLog.slice(0, limit);
  const body = entries.length
    ? `<div class="entries">${entries.map(renderLearningEntry).join('')}</div>`
    : `<p class="empty">${escapeHtml(t('recent.empty'))}</p>`;
  const extra = `<a class="groupbox__extra" href="learning.html">${escapeHtml(t('recent.viewLog'))} →</a>`;
  return groupbox('recent', escapeHtml(t('recent.title')), body, extra);
}

function projectTags(list, className = '') {
  return `<ul class="tags ${className}">${list.map((item) => `<li class="chip">${escapeHtml(item)}</li>`).join('')}</ul>`;
}

export function renderProjectCard(project, options = {}) {
  const concepts = project.concepts && project.concepts.length
    ? `<p class="project__label">${escapeHtml(t('project.concepts'))}</p>${projectTags(project.concepts)}`
    : '';
  const type = options.contributionType
    ? `<p class="project__label">${escapeHtml(t('project.contributionType'))}</p><p class="project__type">${escapeHtml(project.contributionType)}</p>`
    : '';
  const notable = project.notableContributions && project.notableContributions.length
    ? `<p class="project__label">${escapeHtml(t('project.notable'))}</p><ul class="bullets">${project.notableContributions.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : '';
  return `<article class="project" id="${escapeHtml(project.id)}">
    <div class="project__icon">${icon(options.icon || 'folder', 32)}</div>
    <div class="project__main">
      <div class="project__heading">
        <h3 class="project__title">${escapeHtml(project.title)}</h3>
        ${project.status ? renderStatusBadge(project.status) : ''}
      </div>
      <p class="project__desc">${escapeHtml(project.description)}</p>
      <p class="project__label">${escapeHtml(t('project.technologies'))}</p>
      ${projectTags(project.technologies)}
      ${type}
      ${concepts}
      ${notable}
    </div>
    <div class="project__side">
      <a class="btn btn--small" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener">${escapeHtml(t('project.openRepo'))} ↗</a>
    </div>
  </article>`;
}

export function renderFeaturedProjects(limit = 2) {
  const projects = DATA.projects.slice(0, limit);
  const body = projects.length
    ? `<div class="projects projects--compact">${projects.map((p) => renderProjectCard(p, { icon: 'floppy' })).join('')}</div>`
    : `<p class="empty">${escapeHtml(t('featured.empty'))}</p>`;
  const extra = `<a class="groupbox__extra" href="projects.html">${escapeHtml(t('featured.viewAll'))} →</a>`;
  return groupbox('featured', escapeHtml(t('featured.title')), body, extra);
}

export function renderHome() {
  return `<div class="doc">
    ${renderMarquee()}
    ${renderHero()}
    ${renderMission()}
    ${renderTechFocus()}
    ${renderRecentLearning(3)}
    ${renderFeaturedProjects(2)}
  </div>`;
}

/* =========================================================================
   CONTENT: ROADMAP
   ========================================================================= */

export function countRoadmap(groups) {
  const stats = { total: 0, completed: 0, inProgress: 0, planned: 0 };
  groups.forEach((group) => group.items.forEach((item) => {
    stats.total += 1;
    if (item.status === 'completed') stats.completed += 1;
    else if (item.status === 'in-progress') stats.inProgress += 1;
    else stats.planned += 1;
  }));
  return stats;
}

export function renderRoadmapSummary() {
  const stats = countRoadmap([...DATA.roadmap.springBoot, ...DATA.roadmap.svelte]);
  const percent = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
  return groupbox('roadmap-summary', escapeHtml(t('roadmap.summaryTitle')), `
    <dl class="props__list props__list--grid">
      ${propRow(escapeHtml(t('roadmap.total')), `<strong>${stats.total}</strong>`)}
      ${propRow(escapeHtml(t('roadmap.completed')), `<strong>${stats.completed}</strong>`)}
      ${propRow(escapeHtml(t('roadmap.inProgress')), `<strong>${stats.inProgress}</strong>`)}
      ${propRow(escapeHtml(t('roadmap.planned')), `<strong>${stats.planned}</strong>`)}
    </dl>
    ${renderProgress(percent, t('roadmap.percent'))}
    <p class="hint">${escapeHtml(t('roadmap.note'))}</p>
  `);
}

export function renderRoadmapCategory(category) {
  const stats = countRoadmap([category]);
  const items = category.items.map((item) => `<li class="checklist__item" data-status="${escapeHtml(item.status)}">
    <span class="checkbox checkbox--${escapeHtml(item.status)}" aria-hidden="true">${item.status === 'completed' ? '✓' : item.status === 'in-progress' ? '→' : ''}</span>
    <span class="checklist__title">${escapeHtml(item.title)}</span>
    ${renderStatusBadge(item.status)}
  </li>`).join('');
  return groupbox('', escapeHtml(category.category), `
    <div class="groupbox__meta">${escapeHtml(t('roadmap.categoryProgress', { done: stats.completed, total: stats.total }))}</div>
    <ul class="checklist">${items}</ul>
  `, '', 'groupbox--tight');
}

export function renderRoadmapTabs(active = 'springboot') {
  const tabs = [
    { id: 'springboot', label: t('roadmap.springBoot') },
    { id: 'svelte', label: t('roadmap.svelte') }
  ];
  const buttons = tabs.map((tab) => `<button class="tab" role="tab" type="button" id="tab-${tab.id}" data-tab="${tab.id}"
      aria-selected="${active === tab.id}" aria-controls="panel-${tab.id}" tabindex="${active === tab.id ? '0' : '-1'}">${escapeHtml(tab.label)}</button>`).join('');
  return `<div class="tabs" role="tablist" aria-label="${escapeHtml(t('roadmap.title'))}">${buttons}</div>`;
}

export function renderRoadmapPage() {
  const sb = DATA.roadmap.springBoot.map(renderRoadmapCategory).join('');
  const sv = DATA.roadmap.svelte.map(renderRoadmapCategory).join('');
  return `<div class="doc">
    <header class="doc-header">
      <h1 class="doc-title">${escapeHtml(t('roadmap.title'))}</h1>
      <p class="doc-subtitle">${escapeHtml(t('roadmap.subtitle'))}</p>
    </header>
    ${renderRoadmapSummary()}
    ${renderRoadmapTabs('springboot')}
    <div class="tabpanels">
      <div class="tabpanel" role="tabpanel" id="panel-springboot" aria-labelledby="tab-springboot" data-panel="springboot">
        <div class="stack">${sb}</div>
      </div>
      <div class="tabpanel" role="tabpanel" id="panel-svelte" aria-labelledby="tab-svelte" data-panel="svelte" hidden>
        <div class="stack">${sv}</div>
      </div>
    </div>
  </div>`;
}

/* =========================================================================
   CONTENT: PROJECTS
   ========================================================================= */

export function renderProjectsPage() {
  const mainProjects = DATA.projects.length
    ? `<div class="projects">${DATA.projects.map((p) => renderProjectCard(p, { icon: 'floppy' })).join('')}</div>`
    : `<p class="empty">${escapeHtml(t('project.empty'))}</p>`;
  const repos = DATA.personalRepos.length
    ? `<div class="projects projects--compact">${DATA.personalRepos.map((p) => renderProjectCard(p, { icon: 'folder' })).join('')}</div>`
    : `<p class="empty">${escapeHtml(t('project.empty'))}</p>`;
  const contributions = DATA.openSourceContributions.length
    ? `<div class="projects projects--compact">${DATA.openSourceContributions.map((p) => renderProjectCard(p, { icon: 'source', contributionType: true })).join('')}</div>`
    : `<p class="empty">${escapeHtml(t('project.empty'))}</p>`;
  return `<div class="doc">
    <header class="doc-header">
      <h1 class="doc-title">${escapeHtml(t('project.title'))}</h1>
      <p class="doc-subtitle">${escapeHtml(t('project.subtitle'))}</p>
    </header>
    ${groupbox('projects-main', escapeHtml(t('project.groups.main')), mainProjects)}
    ${groupbox('projects-personal', escapeHtml(t('project.groups.personal')), repos)}
    ${groupbox('projects-contrib', escapeHtml(t('project.groups.openSource')), contributions)}
  </div>`;
}

/* =========================================================================
   CONTENT: LEARNING LOG
   ========================================================================= */

export function renderLearningPage() {
  const groups = groupLearningByMonth(DATA.learningLog);
  const months = Object.entries(groups).map(([month, entries], index) => `
    <section class="log-month" aria-labelledby="month-${index}">
      <h2 class="log-month__title" id="month-${index}">${escapeHtml(month)}</h2>
      <div class="log-month__entries">${entries.map(renderLearningEntry).join('')}</div>
    </section>
  `).join('');
  return `<div class="doc">
    <header class="doc-header">
      <h1 class="doc-title">${escapeHtml(t('learning.title'))}</h1>
      <p class="doc-subtitle">${escapeHtml(t('learning.subtitle'))}</p>
      <p class="doc-meta">${escapeHtml(t(DATA.learningLog.length === 1 ? 'learning.countOne' : 'learning.count', { count: DATA.learningLog.length }))}</p>
    </header>
    ${months || `<p class="empty">${escapeHtml(t('learning.empty'))}</p>`}
  </div>`;
}

/* =========================================================================
   CONTENT: ABOUT
   ========================================================================= */

export function renderAboutPage() {
  const p = DATA.profile;
  const experience = ['Java', 'Backend Engineering', 'REST API', 'SOAP', 'LDAP', 'PostgreSQL', 'Docker', 'CI/CD', 'Enterprise Integration'];
  const exploring = ['Spring Boot', 'Svelte', 'Event-driven architecture', 'Observability', 'Cloud-native deployment'];
  const stats = {
    projects: DATA.projects.length,
    repos: DATA.personalRepos.length,
    contributions: DATA.openSourceContributions.length,
    topics: countRoadmap([...DATA.roadmap.springBoot, ...DATA.roadmap.svelte]).total,
    logEntries: DATA.learningLog.length
  };
  return `<div class="doc">
    <header class="doc-header">
      <h1 class="doc-title">${escapeHtml(t('about.title'))}</h1>
      <p class="doc-subtitle">${escapeHtml(t('about.intro', { name: p.name, role: p.role }))}</p>
    </header>
    <div class="about-grid">
      ${groupbox('about-profile', escapeHtml(t('about.propertiesTitle')), `
        <dl class="props__list">
          ${propRow(t('hero.properties.user'), escapeHtml(p.name))}
          ${propRow(t('hero.properties.role'), escapeHtml(p.role))}
          ${propRow(t('hero.properties.focus'), escapeHtml(p.focus))}
          ${propRow(t('hero.properties.status'), `<span class="status-online"><span class="status-online__dot" aria-hidden="true"></span>${escapeHtml(t('hero.properties.online'))}</span>`)}
        </dl>
        <div class="btn-row">
          <a class="btn btn--primary" href="${p.links.githubUrl}" target="_blank" rel="noopener">${escapeHtml(t('about.github'))}</a>
          <a class="btn" href="${p.links.linkedin}" target="_blank" rel="noopener">${escapeHtml(t('about.linkedin'))}</a>
          <a class="btn" href="projects.html">${escapeHtml(t('about.viewProjects'))}</a>
        </div>
      `)}
      ${groupbox('about-stats', escapeHtml(t('about.statsTitle')), `
        <dl class="props__list props__list--grid">
          ${propRow(escapeHtml(t('about.stats.projects')), `<strong>${stats.projects}</strong>`)}
          ${propRow(escapeHtml(t('about.stats.repos')), `<strong>${stats.repos}</strong>`)}
          ${propRow(escapeHtml(t('about.stats.contributions')), `<strong>${stats.contributions}</strong>`)}
          ${propRow(escapeHtml(t('about.stats.topics')), `<strong>${stats.topics}</strong>`)}
          ${propRow(escapeHtml(t('about.stats.logEntries')), `<strong>${stats.logEntries}</strong>`)}
        </dl>
      `)}
    </div>
    ${groupbox('about-exp', escapeHtml(t('about.experience')), `<ul class="chips">${experience.map((item) => `<li class="chip">${escapeHtml(item)}</li>`).join('')}</ul>`)}
    ${groupbox('about-exploring', escapeHtml(t('about.exploring')), `<ul class="chips">${exploring.map((item) => `<li class="chip">${escapeHtml(item)}</li>`).join('')}</ul>`)}
    ${groupbox('about-philosophy', escapeHtml(t('about.philosophy')), `<blockquote class="quote">“${escapeHtml(p.philosophy)}”</blockquote>`)}
  </div>`;
}

/* =========================================================================
   SHELL: DESKTOP ICONS
   ========================================================================= */

export function renderDesktopIcons(page) {
  return DATA.desktopIcons.map((item) => {
    const label = escapeHtml(t(item.labelKey));
    const glyph = icon(item.icon, 32);
    if (item.href) {
      const current = item.id === page;
      return `<a class="desk-icon${current ? ' is-current' : ''}" href="${item.href}"${current ? ' aria-current="page"' : ''}>
        <span class="desk-icon__art">${glyph}</span>
        <span class="desk-icon__label">${label}</span>
      </a>`;
    }
    return `<button type="button" class="desk-icon" data-action="${item.action}">
      <span class="desk-icon__art">${glyph}</span>
      <span class="desk-icon__label">${label}</span>
    </button>`;
  }).join('');
}

/* =========================================================================
   SHELL: WINDOW + MENUS
   ========================================================================= */

function menuLink({ action, href, labelKey, value, role = 'menuitem', iconName, external }) {
  const attrs = [
    `class="menu__item"`,
    `role="${role}"`,
    action ? `data-action="${action}"` : '',
    href ? `href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}` : 'type="button"',
    value != null ? `data-value="${value}"` : ''
  ].filter(Boolean).join(' ');
  return `<a ${attrs}>${iconName ? `<span class="menu__icon">${icon(iconName, 16)}</span>` : ''}<span class="menu__text" data-i18n="${labelKey}">${escapeHtml(t(labelKey))}</span></a>`;
}

function menuRadio({ action, value, labelKey, checked }) {
  return `<button type="button" class="menu__item" role="menuitemradio" aria-checked="${checked ? 'true' : 'false'}" data-action="${action}" data-value="${value}">
    <span class="menu__check" aria-hidden="true">✓</span>
    <span class="menu__text" data-i18n="${labelKey}">${escapeHtml(t(labelKey))}</span>
  </button>`;
}

function menuButton({ action, labelKey, iconName }) {
  return `<button type="button" class="menu__item" role="menuitem" data-action="${action}">
    ${iconName ? `<span class="menu__icon">${icon(iconName, 16)}</span>` : ''}
    <span class="menu__text" data-i18n="${labelKey}">${escapeHtml(t(labelKey))}</span>
  </button>`;
}

function menuGroup(id, labelKey, items) {
  return `<div class="menubar__group">
    <button type="button" class="menubar__btn" data-menu="${id}" aria-haspopup="true" aria-expanded="false" aria-controls="menu-${id}">
      <span data-i18n="${labelKey}">${escapeHtml(t(labelKey))}</span>
    </button>
    <div class="menu" id="menu-${id}" data-menu-panel="${id}" role="menu" aria-label="${escapeHtml(t(labelKey))}" hidden>
      ${items}
    </div>
  </div>`;
}

function renderMenubar(page, state) {
  const file = [
    `<a class="menu__item" role="menuitem" href="${PAGE_FILE.home}">
      <span class="menu__icon">${icon('computer', 16)}</span><span class="menu__text" data-i18n="os.menu.newWindow">New Window</span>
    </a>`,
    menuButton({ action: 'copy-link', labelKey: 'os.menu.copyLink', iconName: 'doc' }),
    `<div class="menu__sep" role="separator"></div>`,
    menuButton({ action: 'close-window', labelKey: 'os.menu.closeWindow' }),
    menuButton({ action: 'shutdown', labelKey: 'os.menu.exit', iconName: 'power' })
  ].join('');

  const edit = [
    menuButton({ action: 'copy-link', labelKey: 'os.menu.copyLink' }),
    menuButton({ action: 'reload', labelKey: 'os.menu.reload', iconName: 'floppy' })
  ].join('');

  const view = [
    `<p class="menu__label" data-i18n="os.menu.theme">Theme</p>`,
    menuRadio({ action: 'set-theme', value: 'win98', labelKey: 'os.themes.win98', checked: state.theme === 'win98' }),
    menuRadio({ action: 'set-theme', value: 'mac', labelKey: 'os.themes.mac', checked: state.theme === 'mac' }),
    menuRadio({ action: 'set-theme', value: 'y2k', labelKey: 'os.themes.y2k', checked: state.theme === 'y2k' }),
    `<div class="menu__sep" role="separator"></div>`,
    `<p class="menu__label" data-i18n="os.menu.language">Language</p>`,
    menuRadio({ action: 'set-lang', value: 'en', labelKey: 'lang.en', checked: state.lang === 'en' }),
    menuRadio({ action: 'set-lang', value: 'id', labelKey: 'lang.id', checked: state.lang === 'id' }),
    `<div class="menu__sep" role="separator"></div>`,
    `<button type="button" class="menu__item" role="menuitemcheckbox" aria-checked="${state.crt ? 'true' : 'false'}" data-action="toggle-crt">
      <span class="menu__check" aria-hidden="true">✓</span>
      <span class="menu__text" data-i18n="os.menu.crt">CRT Effect</span>
      <span class="menu__hint" data-crt-hint>${state.crt ? escapeHtml(t('os.on')) : escapeHtml(t('os.off'))}</span>
    </button>`
  ].join('');

  const go = [
    ['index.html', 'os.menu.home', 'computer', 'home'],
    ['roadmap.html', 'os.menu.roadmap', 'map', 'roadmap'],
    ['projects.html', 'os.menu.projects', 'folder', 'projects'],
    ['learning.html', 'os.menu.learning', 'book', 'learning'],
    ['about.html', 'os.menu.about', 'idcard', 'about']
  ].map(([href, key, iconName, pageKey]) => `<a class="menu__item${pageKey === page ? ' is-current' : ''}" role="menuitem" href="${href}"${pageKey === page ? ' aria-current="page"' : ''}>
      <span class="menu__icon">${icon(iconName, 16)}</span>
      <span class="menu__text" data-i18n="${key}">${escapeHtml(t(key))}</span>
      <span class="menu__shortcut" aria-hidden="true">Alt+${PAGE_INDEX[pageKey]}</span>
    </a>`).join('') + `
    <div class="menu__sep" role="separator"></div>
    <button type="button" class="menu__item" role="menuitem" data-action="guestbook">
      <span class="menu__icon">${icon('note', 16)}</span>
      <span class="menu__text" data-i18n="os.menu.guestbook">Guestbook…</span>
    </button>`;

  const help = [
    menuButton({ action: 'about-os', labelKey: 'os.menu.aboutOs', iconName: 'question' }),
    menuButton({ action: 'shortcuts', labelKey: 'os.menu.shortcuts', iconName: 'key' }),
    `<div class="menu__sep" role="separator"></div>`,
    menuLink({ href: DATA.site.sourceUrl, external: true, labelKey: 'os.menu.source', iconName: 'source' })
  ].join('');

  return [
    menuGroup('file', 'os.menu.file', file),
    menuGroup('edit', 'os.menu.edit', edit),
    menuGroup('view', 'os.menu.view', view),
    menuGroup('go', 'os.menu.go', go),
    menuGroup('help', 'os.menu.help', help)
  ].join('');
}

export function renderWindowChrome(page, state) {
  const title = PAGE_FILE[page] ? `C:\\fsdio\\${PAGE_FILE[page]}` : 'C:\\fsdio';
  const pageLabel = t('nav.' + page) || t('os.taskbar.window');
  return `<section class="window" id="os-window" aria-label="${escapeHtml(t('os.a11y.window'))}: ${escapeHtml(pageLabel)}" data-page="${page}">
    <div class="window__titlebar" id="os-window-titlebar">
      <span class="window__title-icon">${icon(PAGE_ICON[page] || 'computer', 16)}</span>
      <span class="window__title" id="os-window-title">${escapeHtml(title)}</span>
      <div class="window__controls">
        <button type="button" class="titlebar-btn" data-win="minimize" title="${escapeHtml(t('os.taskbar.minimize'))}" aria-label="${escapeHtml(t('os.taskbar.minimize'))}">${controlIcon('minimize')}</button>
        <button type="button" class="titlebar-btn" data-win="maximize" title="${escapeHtml(t('os.taskbar.maximize'))}" aria-label="${escapeHtml(t('os.taskbar.maximize'))}">${controlIcon('maximize')}</button>
        <button type="button" class="titlebar-btn titlebar-btn--close" data-win="close" title="${escapeHtml(t('os.taskbar.close'))}" aria-label="${escapeHtml(t('os.taskbar.close'))}">${controlIcon('close')}</button>
      </div>
    </div>
    <div class="window__menubar" role="menubar" aria-label="${escapeHtml(t('os.a11y.menubar'))}">
      ${renderMenubar(page, state)}
    </div>
    <div class="window__body" id="os-window-body">
      <main id="main" tabindex="-1"></main>
      <footer class="footer" id="os-footer"></footer>
    </div>
    <div class="window__statusbar">
      <span class="statusbar__panel statusbar__panel--path">${escapeHtml(title)}</span>
      <span class="statusbar__panel statusbar__panel--grow" id="os-status">${escapeHtml(t('os.status.ready'))}</span>
      <span class="statusbar__panel statusbar__panel--counter"><span data-i18n="os.taskbar.visitors">${escapeHtml(t('os.taskbar.visitors'))}</span> <span data-counter-slot></span></span>
    </div>
    <div class="window__resize" data-resize aria-hidden="true"></div>
  </section>`;
}

/* =========================================================================
   SHELL: TASKBAR + START MENU
   ========================================================================= */

export function renderTaskbar(page, state, counter, timeText, dateText, minimized) {
  const pageLabel = t('nav.' + page) || t('os.taskbar.window');
  const langLabel = t('lang.' + state.lang);
  const themeLabel = t('os.themes.' + state.theme);
  const startItems = [
    { section: 'os.programs' },
    { href: 'index.html', iconName: 'computer', labelKey: 'nav.home', current: page === 'home' },
    { href: 'roadmap.html', iconName: 'map', labelKey: 'nav.roadmap', current: page === 'roadmap' },
    { href: 'projects.html', iconName: 'folder', labelKey: 'nav.projects', current: page === 'projects' },
    { href: 'learning.html', iconName: 'book', labelKey: 'nav.learning', current: page === 'learning' },
    { href: 'about.html', iconName: 'idcard', labelKey: 'nav.about', current: page === 'about' },
    { section: 'os.documents' },
    { action: 'guestbook', iconName: 'note', labelKey: 'os.guestbookLabel' },
    { action: 'about-os', iconName: 'doc', labelKey: 'os.readme' },
    { action: 'shortcuts', iconName: 'key', labelKey: 'os.help' },
    { section: 'os.settings' },
    { action: 'cycle-lang', iconName: 'globe', label: t('os.languageValue', { lang: langLabel }), ariaLabel: t('lang.switch') },
    { action: 'cycle-theme', iconName: 'theme', label: t('os.themeValue', { theme: themeLabel }) },
    { action: 'toggle-crt', iconName: 'desktop', label: t('os.crtValue', { state: t(state.crt ? 'os.on' : 'os.off') }) },
    { separator: true },
    { action: 'shutdown', iconName: 'power', labelKey: 'os.shutdownLabel', className: 'startmenu__item--power' }
  ];
  const menuItems = startItems.map((item) => {
    if (item.section) return `<p class="startmenu__section" role="presentation" data-i18n="${item.section}">${escapeHtml(t(item.section))}</p>`;
    if (item.separator) return `<div class="startmenu__sep" role="separator"></div>`;
    const label = item.labelKey ? escapeHtml(t(item.labelKey)) : escapeHtml(item.label);
    const i18n = item.labelKey ? ` data-i18n="${item.labelKey}"` : '';
    const aria = item.ariaLabel ? ` aria-label="${escapeHtml(item.ariaLabel)}"` : '';
    const cls = `startmenu__item${item.current ? ' is-current' : ''}${item.className ? ' ' + item.className : ''}`;
    if (item.href) {
      return `<a class="${cls}" role="menuitem" href="${item.href}"${item.current ? ' aria-current="page"' : ''}${aria}>
        <span class="startmenu__icon">${icon(item.iconName, 16)}</span><span${i18n}>${label}</span>
      </a>`;
    }
    return `<button type="button" class="${cls}" role="menuitem" data-action="${item.action}"${aria}>
      <span class="startmenu__icon">${icon(item.iconName, 16)}</span><span${i18n}>${label}</span>
    </button>`;
  }).join('');

  return `<div class="taskbar">
    <div class="taskbar__start-wrap">
      <button type="button" class="taskbar__start" id="start-button" aria-haspopup="true" aria-expanded="false" aria-controls="startmenu" aria-label="${escapeHtml(t('os.startMenu'))}">
        ${icon('logo', 16)}<span class="taskbar__start-text" data-i18n="os.start">${escapeHtml(t('os.start'))}</span>
      </button>
      <div class="startmenu" id="startmenu" role="menu" aria-label="${escapeHtml(t('os.a11y.startMenu'))}" hidden>
        <div class="startmenu__sidebar" aria-hidden="true"><span>${escapeHtml(t('os.brand'))} ${escapeHtml(t('os.edition'))}</span></div>
        <div class="startmenu__body">${menuItems}</div>
      </div>
    </div>
    <div class="taskbar__tasks" role="group" aria-label="${escapeHtml(t('os.taskbar.window'))}">
      <button type="button" class="taskbar__task${minimized ? '' : ' is-active'}" id="task-button" data-action="toggle-window" aria-pressed="${minimized ? 'false' : 'true'}" title="${escapeHtml(pageLabel)}">
        <span class="taskbar__task-icon">${icon(PAGE_ICON[page] || 'computer', 16)}</span>
        <span class="taskbar__task-label">${escapeHtml(pageLabel)}</span>
      </button>
    </div>
    <div class="taskbar__tray" role="group" aria-label="${escapeHtml(t('os.a11y.tray'))}">
      <button type="button" class="tray__btn tray__btn--lang" data-action="cycle-lang" title="${escapeHtml(t('lang.switch'))} — ${escapeHtml(langLabel)}" aria-label="${escapeHtml(t('lang.switch'))} — ${escapeHtml(langLabel)}">${escapeHtml(state.lang.toUpperCase())}</button>
      <button type="button" class="tray__btn tray__btn--icon" data-action="cycle-theme" title="${escapeHtml(t('os.themeValue', { theme: themeLabel }))}" aria-label="${escapeHtml(t('os.themeValue', { theme: themeLabel }))}">${icon('theme', 16)}</button>
      <button type="button" class="tray__btn tray__btn--counter" data-action="guestbook" title="${escapeHtml(t('os.taskbar.visitors'))}: ${counter}" aria-label="${escapeHtml(t('os.taskbar.visitors'))}: ${counter}">${renderCounter(counter)}</button>
      <time class="tray__clock" id="taskbar-clock" datetime="${escapeHtml(dateText)}" title="${escapeHtml(dateText)}" aria-label="${escapeHtml(t('os.taskbar.clock'))}: ${escapeHtml(timeText)}">${escapeHtml(timeText)}</time>
    </div>
    <button type="button" class="taskbar__desk" data-action="show-desktop" title="${escapeHtml(t('os.taskbar.showDesktop'))}" aria-label="${escapeHtml(t('os.taskbar.showDesktop'))}">${icon('desktop', 16)}</button>
  </div>`;
}

/* =========================================================================
   SHELL: FOOTER
   ========================================================================= */

export function renderFooter(counter) {
  const updated = formatDate(DATA.site.updated);
  return `<div class="footer__inner">
    <div class="footer__row">
      <p class="footer__copy">© ${escapeHtml(DATA.site.copyright)} ${escapeHtml(t('footer.copyright'))}. <span class="footer__made">${escapeHtml(t('footer.madeWith'))}</span></p>
      <p class="footer__links">
        <button type="button" class="linkish" data-action="guestbook">${escapeHtml(t('footer.signGuestbook'))}</button>
        <span aria-hidden="true">·</span>
        <a href="${DATA.site.sourceUrl}" target="_blank" rel="noopener">${escapeHtml(t('footer.source'))} ↗</a>
      </p>
    </div>
    <div class="footer__row footer__row--meta">
      <p class="footer__visitors">${escapeHtml(t('footer.visitors'))} <span class="footer__counter">${renderCounter(counter)}</span></p>
      <p class="footer__updated">${escapeHtml(t('footer.lastUpdated', { date: updated }))}</p>
    </div>
    <div class="footer__badges">${renderWebBadges()}</div>
    <p class="footer__construction"><span class="construction-stripes" aria-hidden="true"></span>${escapeHtml(t('footer.underConstruction'))}</p>
  </div>`;
}

/* =========================================================================
   SHELL: DIALOGS
   ========================================================================= */

export function renderDialog({ title, iconName = 'question', body, footer = '', dialogClass = '' }) {
  return `<div class="modal" data-modal>
    <div class="dialog ${dialogClass}" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div class="dialog__titlebar">
        <span class="dialog__icon">${icon(iconName, 16)}</span>
        <h2 class="dialog__title" id="dialog-title">${escapeHtml(title)}</h2>
        <button type="button" class="titlebar-btn titlebar-btn--close" data-dialog-close aria-label="${escapeHtml(t('os.dialog.close'))}">${controlIcon('close')}</button>
      </div>
      <div class="dialog__body">${body}</div>
      <div class="dialog__footer">${footer}</div>
    </div>
  </div>`;
}

export function renderAboutOsBody(state, viewport) {
  return `<p class="dialog__lead">${escapeHtml(t('os.about.intro'))}</p>
  <div class="dialog__columns">
    <section class="dialog__section">
      <h3>${escapeHtml(t('os.about.systemInfo'))}</h3>
      <dl class="props__list">
        ${propRow(t('os.about.os'), `${escapeHtml(t('os.brand'))} ${escapeHtml(t('os.edition'))}`)}
        ${propRow(t('os.about.version'), escapeHtml(DATA.site.version))}
        ${propRow(t('os.about.build'), escapeHtml(DATA.site.build))}
        ${propRow(t('os.about.display'), `${viewport.width} × ${viewport.height} @ ${viewport.dpr}x`)}
        ${propRow(t('os.about.theme'), escapeHtml(t('os.themes.' + state.theme)))}
        ${propRow(t('os.about.processor'), escapeHtml(t('os.about.processorValue')))}
        ${propRow(t('os.about.memory'), escapeHtml(t('os.about.memoryValue')))}
        ${propRow(t('os.about.storage'), escapeHtml(t('os.about.storageValue')))}
      </dl>
    </section>
    <section class="dialog__section">
      <h3>${escapeHtml(t('os.about.credits'))}</h3>
      <p class="hint">${escapeHtml(t('os.about.fontCredit'))}</p>
      <p class="hint">${escapeHtml(t('os.about.uiCredit'))}</p>
      <p class="hint">${escapeHtml(t('os.about.iconCredit'))}</p>
      <h3>${escapeHtml(t('os.about.links'))}</h3>
      <ul class="bullets">
        <li><a href="${DATA.site.sourceUrl}" target="_blank" rel="noopener">${escapeHtml(t('os.about.source'))} ↗</a></li>
        <li><a href="index.html">${escapeHtml(t('os.about.site'))}</a></li>
        <li><a href="${DATA.profile.links.githubUrl}" target="_blank" rel="noopener">GitHub ↗</a></li>
      </ul>
    </section>
  </div>`;
}

export function renderShortcutsBody() {
  const rows = [
    { keys: ['Alt', '1–5'], text: t('os.shortcuts.pages') },
    { keys: ['Alt', 'L'], text: t('os.shortcuts.language') },
    { keys: ['Alt', 'T'], text: t('os.shortcuts.theme') },
    { keys: ['Alt', 'H'], text: t('os.shortcuts.help') },
    { keys: ['Alt', 'M'], text: t('os.shortcuts.minimize') },
    { keys: ['Alt', 'X'], text: t('os.shortcuts.close') },
    { keys: ['Esc'], text: t('os.shortcuts.closeDialog') }
  ];
  return `<p class="dialog__lead">${escapeHtml(t('os.shortcuts.intro'))}</p>
  <table class="shortcut-table">
    <tbody>${rows.map((row) => `<tr><th scope="row">${row.keys.map((key) => `<kbd>${escapeHtml(key)}</kbd>`).join(' + ')}</th><td>${escapeHtml(row.text)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="hint">${escapeHtml(t('os.shortcuts.note'))}</p>`;
}

export function renderGuestbookEntries(entries) {
  if (!entries.length) return `<p class="guestbook__empty">${escapeHtml(t('os.guestbook.empty'))}</p>`;
  return `<ul class="guestbook__list">${entries.map((entry) => `<li class="guestbook__entry">
    <div class="guestbook__entry-head">
      <strong class="guestbook__name">${escapeHtml(entry.name || t('os.guestbook.anonymous'))}</strong>
      <time class="guestbook__date" datetime="${escapeHtml(entry.date)}">${escapeHtml(formatDateTime(entry.date))}</time>
    </div>
    <p class="guestbook__message">${escapeHtml(entry.message)}</p>
  </li>`).join('')}</ul>`;
}

export function renderGuestbookBody(entries) {
  const config = DATA.site;
  return `<p class="dialog__lead">${escapeHtml(t('os.guestbook.intro'))}</p>
  <div class="guestbook">
    <form class="guestbook__form" id="guestbook-form" novalidate>
      <div class="field">
        <label class="field__label" for="guestbook-name" data-i18n="os.guestbook.name">${escapeHtml(t('os.guestbook.name'))}</label>
        <input class="input" id="guestbook-name" name="name" type="text" maxlength="40" autocomplete="name" aria-describedby="guestbook-note guestbook-error" placeholder="${escapeHtml(t('os.guestbook.namePlaceholder'))}" data-i18n-placeholder="os.guestbook.namePlaceholder">
      </div>
      <div class="field">
        <label class="field__label" for="guestbook-message" data-i18n="os.guestbook.message">${escapeHtml(t('os.guestbook.message'))}</label>
        <textarea class="input input--area" id="guestbook-message" name="message" rows="3" maxlength="${config.maxGuestbookLength}" aria-describedby="guestbook-note guestbook-error" placeholder="${escapeHtml(t('os.guestbook.messagePlaceholder'))}" data-i18n-placeholder="os.guestbook.messagePlaceholder"></textarea>
      </div>
      <p class="hint" id="guestbook-note">${escapeHtml(t('os.guestbook.note', { max: config.maxGuestbookLength }))}</p>
      <p class="form__error" id="guestbook-error" role="alert" hidden></p>
      <div class="btn-row">
        <button class="btn btn--primary" type="submit" data-i18n="os.guestbook.submit">${escapeHtml(t('os.guestbook.submit'))}</button>
        <button class="btn" type="button" data-dialog-close data-i18n="os.dialog.close">${escapeHtml(t('os.dialog.close'))}</button>
      </div>
    </form>
    <section class="guestbook__entries" aria-live="polite">
      <h3 class="guestbook__title">${escapeHtml(t(entries.length === 1 ? 'os.guestbook.countOne' : 'os.guestbook.count', { count: entries.length }))}</h3>
      <div data-guestbook-list>${renderGuestbookEntries(entries)}</div>
    </section>
  </div>`;
}

export function renderShutdownScreen() {
  return `<div class="shutdown" id="shutdown-screen" role="dialog" aria-modal="true" aria-labelledby="shutdown-title" hidden>
    <div class="shutdown__inner">
      <p class="shutdown__brand">${escapeHtml(t('os.brand'))} ${escapeHtml(t('os.edition'))}</p>
      <h2 class="shutdown__title" id="shutdown-title">${escapeHtml(t('os.shutdown.safe'))}</h2>
      <p class="shutdown__hint">${escapeHtml(t('os.shutdown.hint'))}</p>
      <div class="shutdown__actions">
        <button type="button" class="btn btn--primary" data-action="restart">${escapeHtml(t('os.shutdown.restart'))}</button>
        <button type="button" class="btn" data-action="back-to-desktop">${escapeHtml(t('os.shutdown.back'))}</button>
      </div>
    </div>
  </div>`;
}
