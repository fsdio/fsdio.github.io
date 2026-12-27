import { setLang, getLang, t } from './components.js';
import { initShell, refreshShell } from './shell.js';

const STORAGE_KEY = 'fsdio-lang';
const PAGES = ['home', 'roadmap', 'projects', 'learning', 'about'];

let pageRender = null;
let pageAfterRender = null;
let shellReady = false;

export function detectPage() {
  const path = window.location.pathname;
  const file = path.split('/').pop() || 'index.html';
  const pageMap = {
    'index.html': 'home',
    '': 'home',
    'roadmap.html': 'roadmap',
    'projects.html': 'projects',
    'learning.html': 'learning',
    'about.html': 'about'
  };
  return pageMap[file] || 'home';
}

function readStoredLang() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function storeLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    /* preferences are optional */
  }
}

function initLanguage() {
  const saved = readStoredLang();
  const browserLang = String(navigator.language || 'en').toLowerCase();
  const lang = saved === 'id' || saved === 'en' ? saved : (browserLang.startsWith('id') ? 'id' : 'en');
  applyLanguage(lang);
  return lang;
}

function applyLanguage(lang) {
  const next = lang === 'id' ? 'id' : 'en';
  setLang(next);
  document.documentElement.lang = next;
  document.documentElement.dataset.lang = next;
  return next;
}

export function switchLanguage(lang, options = {}) {
  const next = lang === 'id' ? 'id' : 'en';
  if (next === getLang() && options.force !== true) return;
  applyLanguage(next);
  storeLang(next);
  if (shellReady) refreshShell(next);
  renderCurrentPage();
  updateTexts();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
}

export function mountPage(render, afterRender) {
  pageRender = render;
  pageAfterRender = afterRender || null;
  if (shellReady) renderCurrentPage();
}

export function renderCurrentPage() {
  const main = document.getElementById('main');
  if (!main || !pageRender) return;
  main.innerHTML = pageRender();
  if (pageAfterRender) pageAfterRender(main);
  updateTexts(main);
}

export function updateTexts(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (key) el.title = t(key);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key) el.setAttribute('aria-label', t(key));
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(key);
  });
}

function init() {
  const page = detectPage();
  if (!PAGES.includes(page)) return;
  const lang = initLanguage();
  initShell({
    page,
    lang,
    callbacks: {
      onLanguageChange: (next) => switchLanguage(next)
    }
  });
  shellReady = true;
  renderCurrentPage();
  updateTexts();

  document.addEventListener('langchange', () => {
    document.documentElement.lang = getLang();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export { getLang, t };
