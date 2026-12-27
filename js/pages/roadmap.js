import { mountPage } from '../app.js';
import { renderRoadmapPage } from '../components.js';

const TABS = ['springboot', 'svelte'];
let activeTab = TABS.includes(window.location.hash.replace('#', ''))
  ? window.location.hash.replace('#', '')
  : 'springboot';

function activateTab(root, id, options = {}) {
  if (!TABS.includes(id)) return;
  activeTab = id;
  const tabs = Array.from(root.querySelectorAll('.tab'));
  const panels = Array.from(root.querySelectorAll('.tabpanel'));

  tabs.forEach((tab) => {
    const selected = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && options.focus) tab.focus();
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== id;
  });

  if (options.updateHash) {
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch (error) {
      /* file:// previews can refuse history updates */
    }
  }
}

function setupTabs(root) {
  const tabs = Array.from(root.querySelectorAll('.tab'));
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(root, tab.dataset.tab));

    tab.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(tab);
      let next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      activateTab(root, tabs[next].dataset.tab, { focus: true });
    });
  });

  activateTab(root, activeTab);
}

mountPage(renderRoadmapPage, setupTabs);
