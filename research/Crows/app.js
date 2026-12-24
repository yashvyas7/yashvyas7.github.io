'use strict';
const paperTitle = document.title;
const tabs = [...document.querySelectorAll('.tabs a[href^="#"]')];
const panels = [...document.querySelectorAll('.panel')];
const names = panels.map(panel => panel.id.replace('panel-', ''));
const storySections = [...document.querySelectorAll('.story-section[id]')].map(section => section.id);
const externalRoutes = new Map(['paper', 'dataset', 'github'].map(name => [name, document.getElementById(`tab-${name}`).href]));
function showRoute({scroll = false} = {}) {
  const hash = location.hash.slice(1);
  if (externalRoutes.has(hash)) {
    location.replace(externalRoutes.get(hash));
    return;
  }
  const section = hash === 'contributions' ? 'research-gap' : hash;
  const name = names.includes(hash) ? hash : 'blog';
  const changed = document.querySelector('.tab.active')?.hash !== `#${name}`;
  for (const tab of tabs) {
    const selected = tab.hash === `#${name}`;
    tab.classList.toggle('active', selected);
    if (selected) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  panels.forEach(panel => { panel.hidden = panel.id !== `panel-${name}`; });
  document.title = name === 'blog' ? paperTitle : `BibTeX | ${paperTitle}`;
  if (storySections.includes(section)) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({behavior: 'instant', block: 'start'}));
  else if (scroll || changed) window.scrollTo({top: 0, behavior: 'instant'});
}
window.addEventListener('hashchange', () => showRoute({scroll: true}));
for (const tab of tabs) {
  tab.addEventListener('click', () => { if (location.hash === tab.hash) window.scrollTo({top: 0, behavior: 'instant'}); });
}
showRoute();
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const value = document.getElementById(button.dataset.copy).textContent;
    const status = document.getElementById('copy-status');
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const textarea = document.createElement('textarea');
        textarea.value = value; textarea.style.position = 'fixed'; textarea.style.opacity = '0';
        document.body.append(textarea); textarea.select();
        const copied = document.execCommand('copy'); textarea.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      button.textContent = 'Copied!'; status.textContent = 'BibTeX copied to clipboard.';
      setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2200);
    } catch {
      button.textContent = 'Select to copy';
      const range = document.createRange(); range.selectNodeContents(document.getElementById(button.dataset.copy));
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Citation selected. Copy it with your keyboard, or download both citations.';
    }
  });
}
