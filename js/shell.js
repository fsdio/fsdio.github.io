import DATA from './data.js';
import {
  t, controlIcon, escapeHtml, renderDesktopIcons, renderWindowChrome,
  renderTaskbar, renderFooter, renderDialog, renderAboutOsBody,
  renderShortcutsBody, renderGuestbookBody, renderGuestbookEntries,
  renderShutdownScreen, renderCounter, pageFile
} from './components.js';

const STORAGE = {
  theme: 'fsdio-theme',
  crt: 'fsdio-crt'
};
const THEMES = ['win98', 'mac', 'y2k'];
const PAGES = ['home', 'roadmap', 'projects', 'learning', 'about'];
const MOBILE_QUERY = '(max-width: 760px)';

const shell = {
  page: 'home',
  lang: 'en',
  theme: 'win98',
  crt: false,
  counter: DATA.site.counterBase,
  minimized: false,
  closed: false,
  maximized: false,
  geometry: null,
  openMenu: null,
  startOpen: false,
  callbacks: {},
  dialog: null,
  booted: false
};

const els = {};
let dragState = null;
let resizeState = null;
let toastTimer = null;
let bootTimer = null;
let clockTimer = null;

/* =========================================================================
   STORAGE HELPERS
   ========================================================================= */

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    /* private mode: preferences simply do not persist */
  }
}

function readSession(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeSession(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch (error) {
    /* ignore */
  }
}

function isMobile() {
  return typeof window.matchMedia === 'function' && window.matchMedia(MOBILE_QUERY).matches;
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/* =========================================================================
   INIT
   ========================================================================= */

export function initShell(options = {}) {
  shell.page = PAGES.includes(options.page) ? options.page : 'home';
  shell.lang = options.lang === 'id' ? 'id' : 'en';
  shell.callbacks = options.callbacks || {};

  const storedTheme = readStorage(STORAGE.theme);
  shell.theme = THEMES.includes(storedTheme) ? storedTheme : 'win98';
  shell.crt = readStorage(STORAGE.crt) === 'on';

  els.desktop = document.getElementById('desktop');
  els.icons = document.getElementById('desktop-icons');
  els.windows = document.getElementById('desktop-windows');
  els.closed = document.getElementById('desktop-closed');
  els.taskbar = document.getElementById('taskbar-slot');
  els.modal = document.getElementById('modal-layer');
  els.toast = document.getElementById('toast');
  els.shutdownRoot = document.getElementById('shutdown-root');

  if (!els.desktop || !els.icons || !els.windows || !els.taskbar) return;

  initCounter();
  applyThemeAttribute();
  applyCrtAttribute();
  renderEverything();
  bindGlobalEvents();
  startClock();
  initBoot();
}

export function setShellPage(page) {
  shell.page = PAGES.includes(page) ? page : 'home';
}

export function refreshShell(lang) {
  if (lang === 'en' || lang === 'id') shell.lang = lang;
  renderEverything();
}

export function getCounter() {
  return shell.counter;
}

/* =========================================================================
   COUNTER
   ========================================================================= */

function initCounter() {
  const base = DATA.site.counterBase;
  let visits = Number(readStorage(DATA.site.visitorKey));
  if (!Number.isFinite(visits) || visits < base) visits = base;
  if (!readSession(DATA.site.visitFlagKey)) {
    visits += 1;
    writeSession(DATA.site.visitFlagKey, '1');
    writeStorage(DATA.site.visitorKey, String(visits));
  }
  shell.counter = visits;
}

/* =========================================================================
   THEME + CRT
   ========================================================================= */

function applyThemeAttribute() {
  document.documentElement.dataset.theme = shell.theme;
}

function applyCrtAttribute() {
  document.documentElement.dataset.crt = shell.crt ? 'on' : 'off';
}

function setTheme(theme, options = {}) {
  const next = THEMES.includes(theme) ? theme : 'win98';
  if (!THEMES.includes(theme)) return;
  const changed = next !== shell.theme;
  shell.theme = next;
  applyThemeAttribute();
  writeStorage(STORAGE.theme, next);
  renderTaskbarEl();
  syncControls();
  if (changed && options.toast !== false) {
    showToast(t('os.toast.theme', { theme: t('os.themes.' + next) }));
  }
}

function cycleTheme() {
  const index = THEMES.indexOf(shell.theme);
  setTheme(THEMES[(index + 1) % THEMES.length]);
}

function toggleCrt(options = {}) {
  shell.crt = !shell.crt;
  applyCrtAttribute();
  writeStorage(STORAGE.crt, shell.crt ? 'on' : 'off');
  syncControls();
  renderTaskbarEl();
  if (options.toast !== false) {
    showToast(t('os.toast.crt', { state: t(shell.crt ? 'os.on' : 'os.off') }));
  }
}

/* =========================================================================
   LANGUAGE
   ========================================================================= */

function requestLanguage(lang) {
  if (lang === shell.lang) return;
  if (typeof shell.callbacks.onLanguageChange === 'function') {
    shell.callbacks.onLanguageChange(lang);
  } else {
    shell.lang = lang;
    renderEverything();
  }
  showToast(t('os.toast.language', { lang: t('lang.' + lang) }));
}

function cycleLanguage() {
  requestLanguage(shell.lang === 'en' ? 'id' : 'en');
}

/* =========================================================================
   RENDERING
   ========================================================================= */

function renderEverything() {
  captureGeometry();
  renderDesktop();
  renderWindow();
  renderTaskbarEl();
  renderFooterEl();
  renderClosedHint();
  renderShutdown();
  syncControls();
  applyWindowState();
  updateClock();
  refreshDialog();
}

function renderDesktop() {
  const focusAction = focusedAction();
  els.icons.innerHTML = renderDesktopIcons(shell.page);
  restoreFocus(focusAction, els.icons);
}

function renderWindow() {
  shell.openMenu = null;
  els.windows.innerHTML = renderWindowChrome(shell.page, {
    lang: shell.lang,
    theme: shell.theme,
    crt: shell.crt
  });
  const counterSlot = els.windows.querySelector('[data-counter-slot]');
  if (counterSlot) counterSlot.innerHTML = renderCounter(shell.counter);
  applyGeometry();
}

function renderTaskbarEl() {
  if (!els.taskbar) return;
  const focusAction = focusedAction();
  const startFocused = document.activeElement && document.activeElement.id === 'start-button';
  els.taskbar.innerHTML = renderTaskbar(
    shell.page,
    { lang: shell.lang, theme: shell.theme, crt: shell.crt },
    shell.counter,
    formatClockTime(),
    formatClockDate(),
    shell.minimized || shell.closed
  );
  shell.startOpen = false;
  updateClock();
  updateTaskbarState();
  if (startFocused) {
    const startButton = document.getElementById('start-button');
    if (startButton) startButton.focus();
  } else {
    restoreFocus(focusAction, els.taskbar);
  }
}

function renderFooterEl() {
  const footer = document.getElementById('os-footer');
  if (footer) footer.innerHTML = renderFooter(shell.counter);
}

function renderClosedHint() {
  if (!els.closed) return;
  if (!shell.closed) {
    els.closed.hidden = true;
    els.closed.innerHTML = '';
    return;
  }
  els.closed.hidden = false;
  els.closed.innerHTML = `<div class="desk-hint">
    <p class="desk-hint__eyebrow">${escapeHtml(t('os.brand'))} ${escapeHtml(t('os.edition'))}</p>
    <h2 class="desk-hint__title">${escapeHtml(t('os.desktop.closed'))}</h2>
    <p class="desk-hint__text">${escapeHtml(t('os.desktop.closedText', { page: t('nav.' + shell.page) }))}</p>
    <div class="btn-row">
      <button type="button" class="btn btn--primary" data-action="open-window">${escapeHtml(t('os.desktop.reopen'))}</button>
      <a class="btn" href="${pageFile('home')}">${escapeHtml(t('os.desktop.goHome'))}</a>
    </div>
    <p class="hint">${escapeHtml(t('os.desktop.hint'))}</p>
  </div>`;
}

function renderShutdown() {
  if (!els.shutdownRoot) return;
  const wasHidden = !els.shutdownRoot.querySelector('#shutdown-screen') || els.shutdownRoot.querySelector('#shutdown-screen').hidden;
  els.shutdownRoot.innerHTML = renderShutdownScreen();
  const screen = els.shutdownRoot.querySelector('#shutdown-screen');
  if (screen) screen.hidden = wasHidden;
}

/* =========================================================================
   WINDOW GEOMETRY + STATE
   ========================================================================= */

function getWindowEl() {
  return document.getElementById('os-window');
}

function captureGeometry() {
  const win = getWindowEl();
  if (!win || !els.desktop) return;
  if (win.hidden || win.classList.contains('is-maximized')) return;
  const desktopRect = els.desktop.getBoundingClientRect();
  const rect = win.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  shell.geometry = {
    left: rect.left - desktopRect.left,
    top: rect.top - desktopRect.top,
    width: rect.width,
    height: rect.height
  };
}

function applyGeometry() {
  const win = getWindowEl();
  if (!win || !els.desktop) return;
  if (isMobile() || shell.maximized) {
    win.style.left = '';
    win.style.top = '';
    win.style.width = '';
    win.style.height = '';
    return;
  }
  if (!shell.geometry) return;
  const desktopRect = els.desktop.getBoundingClientRect();
  const width = Math.min(shell.geometry.width, desktopRect.width);
  const height = Math.min(shell.geometry.height, desktopRect.height);
  const left = clamp(shell.geometry.left, 0, Math.max(0, desktopRect.width - width));
  const top = clamp(shell.geometry.top, 0, Math.max(0, desktopRect.height - height));
  win.style.left = left + 'px';
  win.style.top = top + 'px';
  win.style.width = width + 'px';
  win.style.height = height + 'px';
}

function applyWindowState() {
  const win = getWindowEl();
  if (!win) return;
  win.hidden = shell.closed || shell.minimized;
  win.classList.toggle('is-maximized', shell.maximized);

  const maxButton = win.querySelector('[data-win="maximize"]');
  if (maxButton) {
    const label = shell.maximized ? t('os.taskbar.restore') : t('os.taskbar.maximize');
    maxButton.innerHTML = controlIcon(shell.maximized ? 'restore' : 'maximize');
    maxButton.title = label;
    maxButton.setAttribute('aria-label', label);
  }

  applyGeometry();
  updateTaskbarState();
}

function updateTaskbarState() {
  const taskButton = document.getElementById('task-button');
  if (!taskButton) return;
  const visible = !shell.closed && !shell.minimized;
  taskButton.classList.toggle('is-active', visible);
  taskButton.hidden = shell.closed;
  taskButton.setAttribute('aria-pressed', String(visible));
}

function toggleWindow() {
  if (shell.closed) {
    openWindow();
    return;
  }
  shell.minimized = !shell.minimized;
  applyWindowState();
  if (!shell.minimized) {
    const win = getWindowEl();
    if (win) {
      const main = win.querySelector('main');
      if (main) main.focus({ preventScroll: true });
    }
  }
}

function minimizeWindow() {
  if (shell.closed) return;
  shell.minimized = true;
  applyWindowState();
  const startButton = document.getElementById('start-button');
  if (startButton) startButton.focus();
}

function closeWindow() {
  if (shell.closed) return;
  captureGeometry();
  shell.closed = true;
  shell.minimized = false;
  applyWindowState();
  renderClosedHint();
  const reopen = els.closed && els.closed.querySelector('[data-action="open-window"]');
  if (reopen) reopen.focus();
}

function openWindow() {
  shell.closed = false;
  shell.minimized = false;
  renderClosedHint();
  applyWindowState();
  const win = getWindowEl();
  if (win) {
    const main = win.querySelector('main');
    if (main) main.focus({ preventScroll: true });
  }
}

function toggleMaximize() {
  if (shell.closed) return;
  if (!shell.maximized) captureGeometry();
  shell.maximized = !shell.maximized;
  applyWindowState();
}

/* =========================================================================
   START MENU + WINDOW MENUS
   ========================================================================= */

function startMenuEl() {
  return document.getElementById('startmenu');
}

function setStartOpen(open, focusFirst = false) {
  const menu = startMenuEl();
  const button = document.getElementById('start-button');
  if (!menu || !button) return;
  shell.startOpen = open;
  menu.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  button.classList.toggle('is-open', open);
  if (open && focusFirst) {
    const first = menu.querySelector('.startmenu__item');
    if (first) first.focus();
  }
}

function closeStartMenu(restoreFocus = false) {
  if (!shell.startOpen) return;
  setStartOpen(false);
  if (restoreFocus) {
    const button = document.getElementById('start-button');
    if (button) button.focus();
  }
}

function toggleStartMenu() {
  setStartOpen(!shell.startOpen, !shell.startOpen);
}

function closeMenus(restoreFocus = false) {
  if (!shell.openMenu) return;
  const active = shell.openMenu;
  shell.openMenu = null;
  document.querySelectorAll('.menu').forEach((panel) => { panel.hidden = true; });
  document.querySelectorAll('.menubar__btn').forEach((button) => {
    button.setAttribute('aria-expanded', 'false');
    button.classList.remove('is-open');
  });
  if (restoreFocus) {
    const button = document.querySelector(`.menubar__btn[data-menu="${active}"]`);
    if (button) button.focus();
  }
}

function openMenu(id, focus = 'none') {
  const button = document.querySelector(`.menubar__btn[data-menu="${id}"]`);
  const panel = document.querySelector(`.menu[data-menu-panel="${id}"]`);
  if (!button || !panel) return;
  closeMenus();
  shell.openMenu = id;
  panel.hidden = false;
  positionMenu(panel);
  button.setAttribute('aria-expanded', 'true');
  button.classList.add('is-open');
  if (focus !== 'none') {
    const items = menuItems(panel);
    if (!items.length) return;
    const target = focus === 'last' ? items[items.length - 1] : items[0];
    target.focus();
  }
}

function positionMenu(panel) {
  const win = document.getElementById('os-window');
  const group = panel.parentElement;
  if (!win || !group) return;
  panel.style.left = '0';
  panel.style.right = 'auto';
  const bounds = win.getBoundingClientRect();
  const groupRect = group.getBoundingClientRect();
  const rect = panel.getBoundingClientRect();
  if (rect.right > bounds.right - 2) {
    panel.style.left = `${bounds.right - 2 - rect.right}px`;
  } else if (rect.left < bounds.left + 2) {
    panel.style.left = `${bounds.left + 2 - groupRect.left}px`;
  }
}

function menuItems(panel) {
  return Array.from(panel.querySelectorAll('.menu__item')).filter((item) => !item.disabled);
}

/* =========================================================================
   FOCUS + TOAST
   ========================================================================= */

function focusedAction() {
  const active = document.activeElement;
  if (!active || !active.closest) return null;
  const el = active.closest('[data-action]');
  return el ? el.dataset.action : null;
}

function restoreFocus(action, root) {
  if (!action || !root) return;
  const el = root.querySelector(`[data-action="${action}"]`);
  if (el && document.body.contains(el)) {
    try { el.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
  }
}

function showToast(message) {
  if (!els.toast || !message) return;
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 3600);
}

/* =========================================================================
   CLOCK
   ========================================================================= */

function formatClockTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

function formatClockDate(date = new Date()) {
  return date.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function updateClock() {
  const clock = document.getElementById('taskbar-clock');
  if (!clock) return;
  const now = new Date();
  const time = formatClockTime(now);
  const date = formatClockDate(now);
  clock.textContent = time;
  clock.setAttribute('datetime', now.toISOString());
  clock.title = date;
  clock.setAttribute('aria-label', `${t('os.taskbar.clock')}: ${time} — ${date}`);
}

function startClock() {
  clearInterval(clockTimer);
  clockTimer = setInterval(updateClock, 15000);
}

/* =========================================================================
   SYNC (menu checks, themes, CRT)
   ========================================================================= */

function syncControls() {
  document.querySelectorAll('[data-action="set-theme"]').forEach((el) => {
    el.setAttribute('aria-checked', String(el.dataset.value === shell.theme));
  });
  document.querySelectorAll('[data-action="set-lang"]').forEach((el) => {
    el.setAttribute('aria-checked', String(el.dataset.value === shell.lang));
  });
  const crtToggle = document.querySelector('[data-action="toggle-crt"]');
  if (crtToggle && crtToggle.getAttribute('role') === 'menuitemcheckbox') {
    crtToggle.setAttribute('aria-checked', String(shell.crt));
  }
  document.querySelectorAll('[data-crt-hint]').forEach((el) => {
    el.textContent = t(shell.crt ? 'os.on' : 'os.off');
  });
  const status = document.getElementById('os-status');
  if (status) status.textContent = t('os.status.ready');
}

/* =========================================================================
   DIALOGS
   ========================================================================= */

function setBackgroundInert(inert) {
  [els.windows, els.icons, els.taskbar].forEach((el) => {
    if (!el) return;
    if (inert) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  });
}

function dialogFooter() {
  return `<button type="button" class="btn btn--primary" data-dialog-close>${escapeHtml(t('os.dialog.close'))}</button>`;
}

function openDialog(config) {
  if (!els.modal) return;
  if (shell.dialog) closeDialog(false);
  shell.dialog = {
    config,
    previousFocus: document.activeElement
  };
  els.modal.hidden = false;
  setBackgroundInert(true);
  renderDialogContent(true);
}

function renderDialogContent(focusFirst = false) {
  if (!shell.dialog || !els.modal) return;
  const { config } = shell.dialog;
  const values = captureDialogValues();
  const title = config.titleKey ? t(config.titleKey) : config.title;
  const body = typeof config.body === 'function' ? config.body() : config.body;
  const footer = typeof config.footer === 'function' ? config.footer() : (config.footer !== undefined ? config.footer : dialogFooter());
  els.modal.innerHTML = renderDialog({
    title,
    iconName: config.iconName || 'question',
    body,
    footer,
    dialogClass: config.dialogClass || ''
  });
  if (typeof config.onMount === 'function') config.onMount(els.modal);
  restoreDialogValues(values);
  if (focusFirst) {
    const target = els.modal.querySelector('[data-dialog-close], input, textarea, button, a[href]');
    if (target) target.focus();
  }
}

function captureDialogValues() {
  const values = {};
  const name = document.getElementById('guestbook-name');
  const message = document.getElementById('guestbook-message');
  const error = document.getElementById('guestbook-error');
  if (name) values.name = name.value;
  if (message) values.message = message.value;
  if (error && !error.hidden) values.error = error.textContent;
  return values;
}

function restoreDialogValues(values) {
  const name = document.getElementById('guestbook-name');
  const message = document.getElementById('guestbook-message');
  const error = document.getElementById('guestbook-error');
  if (name && values.name) name.value = values.name;
  if (message && values.message) message.value = values.message;
  if (error && values.error) {
    error.textContent = values.error;
    error.hidden = false;
  }
}

function refreshDialog() {
  if (shell.dialog) renderDialogContent(false);
}

function closeDialog(restoreFocus = true) {
  if (!shell.dialog) return;
  const previous = shell.dialog.previousFocus;
  shell.dialog = null;
  if (els.modal) {
    els.modal.hidden = true;
    els.modal.innerHTML = '';
  }
  setBackgroundInert(false);
  if (restoreFocus && previous && document.body.contains(previous)) {
    try { previous.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
  }
}

function openAboutDialog() {
  openDialog({
    titleKey: 'os.about.title',
    iconName: 'computer',
    body: () => renderAboutOsBody(shell, {
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: window.devicePixelRatio || 1
    }),
    footer: () => `<button type="button" class="btn btn--primary" data-dialog-close>${escapeHtml(t('os.dialog.ok'))}</button>`
  });
}

function openShortcutsDialog() {
  openDialog({
    titleKey: 'os.shortcuts.title',
    iconName: 'key',
    body: () => renderShortcutsBody(),
    footer: dialogFooter()
  });
}

/* ---- guestbook ---------------------------------------------------------- */

function loadGuestbook() {
  try {
    const raw = window.localStorage.getItem(DATA.site.guestbookKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => entry && typeof entry.name === 'string' && typeof entry.message === 'string').slice(0, DATA.site.maxGuestbookEntries);
  } catch (error) {
    return [];
  }
}

function saveGuestbook(entries) {
  try {
    window.localStorage.setItem(DATA.site.guestbookKey, JSON.stringify(entries));
  } catch (error) {
    showToast(t('os.toast.error'));
  }
}

function openGuestbookDialog() {
  let entries = loadGuestbook();
  openDialog({
    titleKey: 'os.guestbook.title',
    iconName: 'note',
    dialogClass: 'dialog--guestbook',
    body: () => renderGuestbookBody(entries),
    footer: '',
    onMount: (root) => {
      const form = root.querySelector('#guestbook-form');
      if (!form) return;
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = root.querySelector('#guestbook-name');
        const messageInput = root.querySelector('#guestbook-message');
        const errorEl = root.querySelector('#guestbook-error');
        const name = (nameInput.value || '').trim();
        const message = (messageInput.value || '').trim();
        if (!name) {
          showFormError(errorEl, t('os.guestbook.errorName'), nameInput);
          return;
        }
        if (!message) {
          showFormError(errorEl, t('os.guestbook.errorMessage'), messageInput);
          return;
        }
        entries = [{
          name: name.slice(0, 40),
          message: message.slice(0, DATA.site.maxGuestbookLength),
          date: new Date().toISOString()
        }, ...entries].slice(0, DATA.site.maxGuestbookEntries);
        nameInput.removeAttribute('aria-invalid');
        messageInput.removeAttribute('aria-invalid');
        saveGuestbook(entries);
        const list = root.querySelector('[data-guestbook-list]');
        if (list) list.innerHTML = renderGuestbookEntries(entries);
        const heading = root.querySelector('.guestbook__title');
        if (heading) heading.textContent = t(entries.length === 1 ? 'os.guestbook.countOne' : 'os.guestbook.count', { count: entries.length });
        const live = root.querySelector('.guestbook__entries');
        if (live) live.setAttribute('aria-live', 'polite');
        nameInput.value = '';
        messageInput.value = '';
        if (errorEl) {
          errorEl.hidden = false;
          errorEl.textContent = t('os.guestbook.saved');
          errorEl.classList.add('is-ok');
        }
        showToast(t('os.toast.guestbook'));
        nameInput.focus();
      });
    }
  });
}

function showFormError(el, message, field) {
  if (el) {
    el.hidden = false;
    el.textContent = message;
    el.classList.remove('is-ok');
  }
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    field.focus();
  }
}

/* ---- shutdown ----------------------------------------------------------- */

function shutdownScreenEl() {
  return document.getElementById('shutdown-screen');
}

function showShutdown() {
  const screen = shutdownScreenEl();
  if (!screen) return;
  screen.hidden = false;
  document.documentElement.classList.add('is-shutdown');
  closeMenus();
  closeStartMenu();
  closeDialog(false);
  const restart = screen.querySelector('[data-action="restart"]');
  if (restart) restart.focus();
}

function hideShutdown() {
  const screen = shutdownScreenEl();
  if (!screen) return;
  screen.hidden = true;
  document.documentElement.classList.remove('is-shutdown');
  const win = getWindowEl();
  if (win && !win.hidden) {
    const main = win.querySelector('main');
    if (main) main.focus({ preventScroll: true });
  }
}

/* =========================================================================
   CLIPBOARD
   ========================================================================= */

async function copyPageAddress() {
  const url = window.location.href;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      throw new Error('Clipboard API unavailable');
    }
    showToast(t('os.toast.copied'));
  } catch (error) {
    const helper = document.createElement('textarea');
    helper.value = url;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
    helper.remove();
    showToast(copied ? t('os.toast.copied') : t('os.toast.error'));
  }
}

/* =========================================================================
   ACTIONS
   ========================================================================= */

function handleAction(action, el) {
  if (!action) return;
  switch (action) {
    case 'guestbook':
      closeStartMenu(false);
      closeMenus();
      openGuestbookDialog();
      break;
    case 'about-os':
      closeStartMenu(false);
      closeMenus();
      openAboutDialog();
      break;
    case 'shortcuts':
      closeStartMenu(false);
      closeMenus();
      openShortcutsDialog();
      break;
    case 'shutdown':
      showShutdown();
      break;
    case 'restart':
      try { window.sessionStorage.removeItem('fsdio-boot'); } catch (error) { /* boot will simply be skipped */ }
      window.location.reload();
      break;
    case 'back-to-desktop':
      hideShutdown();
      break;
    case 'close-window':
      closeMenus();
      closeWindow();
      break;
    case 'open-window':
      openWindow();
      break;
    case 'toggle-window':
      toggleWindow();
      break;
    case 'show-desktop':
      minimizeWindow();
      break;
    case 'reload':
      window.location.reload();
      break;
    case 'copy-link':
      closeMenus();
      copyPageAddress();
      break;
    case 'cycle-lang':
      closeStartMenu(false);
      cycleLanguage();
      break;
    case 'set-lang':
      closeStartMenu(false);
      closeMenus();
      requestLanguage(el.dataset.value);
      break;
    case 'cycle-theme':
      closeStartMenu(false);
      cycleTheme();
      break;
    case 'set-theme':
      closeMenus();
      setTheme(el.dataset.value);
      break;
    case 'toggle-crt':
      closeMenus();
      toggleCrt();
      break;
    default:
      break;
  }
}

/* =========================================================================
   EVENTS
   ========================================================================= */

function bindGlobalEvents() {
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeyDown);
  els.windows.addEventListener('keydown', onWindowKeyDown);
  els.windows.addEventListener('pointerdown', onWindowPointerDown);
  els.windows.addEventListener('dblclick', onWindowDoubleClick);
  window.addEventListener('resize', onViewportChange);
  window.addEventListener('storage', onStorageChange);

  if (els.modal) {
    els.modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-dialog-close]')) {
        closeDialog();
        return;
      }
      if (event.target.hasAttribute('data-modal')) closeDialog();
    });
  }

  const shutdownRoot = document.getElementById('shutdown-root');
  if (shutdownRoot) {
    shutdownRoot.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (target) handleAction(target.dataset.action, target);
    });
  }
}

function onDocumentClick(event) {
  const target = event.target;
  const startMenu = startMenuEl();
  const startButton = document.getElementById('start-button');

  if (shell.startOpen && startMenu && !startMenu.contains(target) && !(startButton && startButton.contains(target))) {
    closeStartMenu(false);
  }
  if (shell.openMenu && !target.closest('.menubar__group')) {
    closeMenus();
  }

  if (target.closest('#modal-layer') || target.closest('#shutdown-root')) return;

  if (startButton && startButton.contains(target)) {
    toggleStartMenu();
    return;
  }

  const winButton = target.closest('[data-win]');
  if (winButton && target.closest('#os-window')) {
    const action = winButton.dataset.win;
    if (action === 'minimize') minimizeWindow();
    else if (action === 'maximize') toggleMaximize();
    else if (action === 'close') closeWindow();
    return;
  }

  const menuButton = target.closest('.menubar__btn');
  if (menuButton) {
    const id = menuButton.dataset.menu;
    if (shell.openMenu === id) closeMenus();
    else openMenu(id);
    return;
  }

  const menuItem = target.closest('.menu__item');
  if (menuItem) {
    closeMenus();
    if (menuItem.dataset.action) handleAction(menuItem.dataset.action, menuItem);
    return;
  }

  const startItem = target.closest('.startmenu__item');
  if (startItem) {
    closeStartMenu(false);
    if (startItem.dataset.action) handleAction(startItem.dataset.action, startItem);
    return;
  }

  const actionEl = target.closest('[data-action]');
  if (actionEl) handleAction(actionEl.dataset.action, actionEl);
}

function onWindowKeyDown(event) {
  const menuButton = event.target.closest('.menubar__btn');
  if (menuButton) {
    const id = menuButton.dataset.menu;
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openMenu(id, 'first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openMenu(id, 'last');
    }
    return;
  }

  const panel = event.target.closest('.menu');
  if (panel) {
    const items = menuItems(panel);
    if (!items.length) return;
    const index = items.indexOf(event.target);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(index + 1) % items.length].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1].focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeMenus(true);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const buttons = Array.from(document.querySelectorAll('.menubar__btn'));
      const current = buttons.findIndex((button) => button.dataset.menu === shell.openMenu);
      if (current === -1) return;
      event.preventDefault();
      const next = event.key === 'ArrowRight' ? (current + 1) % buttons.length : (current - 1 + buttons.length) % buttons.length;
      openMenu(buttons[next].dataset.menu, 'first');
    }
  }
}

function onWindowPointerDown(event) {
  if (event.button !== 0) return;
  const titlebar = event.target.closest('.window__titlebar');
  const resizeHandle = event.target.closest('[data-resize]');
  if (resizeHandle && !shell.closed && !shell.minimized && !shell.maximized) {
    startResize(event);
    return;
  }
  if (!titlebar || event.target.closest('button')) return;
  startDrag(event);
}

function onWindowDoubleClick(event) {
  if (event.target.closest('.window__titlebar') && !event.target.closest('button')) {
    toggleMaximize();
  }
}

function startDrag(event) {
  if (shell.maximized || shell.closed || shell.minimized || isMobile()) return;
  const win = getWindowEl();
  if (!win || !els.desktop) return;
  const desktopRect = els.desktop.getBoundingClientRect();
  const rect = win.getBoundingClientRect();
  dragState = {
    win,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    width: rect.width,
    height: rect.height,
    desktopWidth: desktopRect.width,
    desktopHeight: desktopRect.height
  };
  win.classList.add('is-dragging');
  document.body.classList.add('is-dragging');
  win.style.width = rect.width + 'px';
  win.style.height = rect.height + 'px';
  win.style.left = (rect.left - desktopRect.left) + 'px';
  win.style.top = (rect.top - desktopRect.top) + 'px';
  document.addEventListener('pointermove', onDragMove);
  document.addEventListener('pointerup', stopDrag);
  document.addEventListener('pointercancel', stopDrag);
  event.preventDefault();
}

function onDragMove(event) {
  if (!dragState) return;
  const { win } = dragState;
  const desktopRect = els.desktop.getBoundingClientRect();
  const left = clamp(event.clientX - desktopRect.left - dragState.offsetX, 0, Math.max(0, desktopRect.width - dragState.width));
  const top = clamp(event.clientY - desktopRect.top - dragState.offsetY, 0, Math.max(0, desktopRect.height - dragState.height));
  win.style.left = left + 'px';
  win.style.top = top + 'px';
  shell.geometry = { left, top, width: dragState.width, height: dragState.height };
}

function stopDrag() {
  if (!dragState) return;
  dragState.win.classList.remove('is-dragging');
  document.body.classList.remove('is-dragging');
  dragState = null;
  document.removeEventListener('pointermove', onDragMove);
  document.removeEventListener('pointerup', stopDrag);
  document.removeEventListener('pointercancel', stopDrag);
}

function startResize(event) {
  const win = getWindowEl();
  if (!win || !els.desktop) return;
  const desktopRect = els.desktop.getBoundingClientRect();
  const rect = win.getBoundingClientRect();
  const left = rect.left - desktopRect.left;
  const top = rect.top - desktopRect.top;
  resizeState = {
    win,
    startX: event.clientX,
    startY: event.clientY,
    width: rect.width,
    height: rect.height,
    left,
    top,
    desktopWidth: desktopRect.width,
    desktopHeight: desktopRect.height
  };
  win.classList.add('is-resizing');
  document.body.classList.add('is-resizing');
  document.addEventListener('pointermove', onResizeMove);
  document.addEventListener('pointerup', stopResize);
  document.addEventListener('pointercancel', stopResize);
  event.preventDefault();
  event.stopPropagation();
}

function onResizeMove(event) {
  if (!resizeState) return;
  const { win } = resizeState;
  const width = clamp(resizeState.width + (event.clientX - resizeState.startX), 340, Math.max(340, resizeState.desktopWidth - resizeState.left));
  const height = clamp(resizeState.height + (event.clientY - resizeState.startY), 260, Math.max(260, resizeState.desktopHeight - resizeState.top));
  win.style.width = width + 'px';
  win.style.height = height + 'px';
  shell.geometry = { left: resizeState.left, top: resizeState.top, width, height };
}

function stopResize() {
  if (!resizeState) return;
  resizeState.win.classList.remove('is-resizing');
  document.body.classList.remove('is-resizing');
  resizeState = null;
  document.removeEventListener('pointermove', onResizeMove);
  document.removeEventListener('pointerup', stopResize);
  document.removeEventListener('pointercancel', stopResize);
}

function onViewportChange() {
  if (isMobile()) {
    const win = getWindowEl();
    if (win) {
      win.style.left = '';
      win.style.top = '';
      win.style.width = '';
      win.style.height = '';
    }
    return;
  }
  applyGeometry();
}

function onStorageChange(event) {
  if (event.key === STORAGE.theme && THEMES.includes(event.newValue)) {
    shell.theme = event.newValue;
    applyThemeAttribute();
    renderTaskbarEl();
    syncControls();
  }
}

function onKeyDown(event) {
  const target = event.target;
  const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);

  if (event.key === 'Escape') {
    if (shell.dialog) {
      closeDialog();
      return;
    }
    if (shell.openMenu) {
      closeMenus(true);
      return;
    }
    if (shell.startOpen) {
      closeStartMenu(true);
      return;
    }
    const screen = shutdownScreenEl();
    if (screen && !screen.hidden) {
      hideShutdown();
      return;
    }
  }

  if (shell.dialog && event.key === 'Tab') {
    trapFocus(event, els.modal);
    return;
  }

  if (shell.startOpen) {
    const menu = startMenuEl();
    if (menu && menu.contains(target)) {
      const items = Array.from(menu.querySelectorAll('.startmenu__item'));
      const index = items.indexOf(target.closest('.startmenu__item'));
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
        return;
      }
      if (event.key === 'Home') {
        event.preventDefault();
        items[0].focus();
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        items[items.length - 1].focus();
        return;
      }
      if (event.key === 'Tab') closeStartMenu(false);
    }
    const startButton = document.getElementById('start-button');
    if (startButton && event.target === startButton && event.key === 'ArrowUp') {
      event.preventDefault();
      setStartOpen(true, true);
      return;
    }
  }

  if (typing || event.ctrlKey || event.metaKey) return;
  if (!event.altKey) return;

  const key = event.key.toLowerCase();
  if (key >= '1' && key <= '5') {
    event.preventDefault();
    const page = PAGES[Number(key) - 1];
    window.location.href = pageFile(page);
    return;
  }
  if (key === 'l') {
    event.preventDefault();
    cycleLanguage();
  } else if (key === 't') {
    event.preventDefault();
    cycleTheme();
  } else if (key === 'h') {
    event.preventDefault();
    openShortcutsDialog();
  } else if (key === 'm') {
    event.preventDefault();
    minimizeWindow();
  } else if (key === 'x') {
    event.preventDefault();
    closeWindow();
  }
}

function trapFocus(event, root) {
  if (!root) return;
  const focusable = Array.from(root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
    .filter((el) => !el.disabled && el.offsetParent !== null);
  if (!focusable.length) {
    event.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (!root.contains(active)) {
    event.preventDefault();
    first.focus();
    return;
  }
  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

/* =========================================================================
   BOOT SCREEN
   ========================================================================= */

function initBoot() {
  const boot = document.getElementById('boot');
  if (!boot) return;
  if (document.documentElement.dataset.boot === 'off') {
    boot.remove();
    return;
  }
  writeSession('fsdio-boot', 'seen');
  const dismiss = () => {
    if (shell.booted) return;
    shell.booted = true;
    clearTimeout(bootTimer);
    boot.classList.add('is-done');
    setTimeout(() => boot.remove(), 450);
    document.removeEventListener('keydown', dismiss);
    document.removeEventListener('pointerdown', dismiss);
  };
  bootTimer = setTimeout(dismiss, prefersReducedMotion() ? 250 : 1400);
  document.addEventListener('keydown', dismiss);
  document.addEventListener('pointerdown', dismiss);
}
