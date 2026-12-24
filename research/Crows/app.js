'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
const names = tabs.map(tab => tab.hash.slice(1));
const storySections = [...document.querySelectorAll('.story-section[id]')].map(section => section.id);
function showRoute({scroll = false} = {}) {
  const hash = location.hash.slice(1);
  const name = names.includes(hash) ? hash : 'blog';
  const changed = document.querySelector('.tab.active')?.hash !== `#${name}`;
  for (const tab of tabs) {
    const selected = tab.hash === `#${name}`;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  panels.forEach(panel => { panel.hidden = panel.id !== `panel-${name}`; });
  document.title = name === 'blog' ? 'CROWS — Multilingual Speech Research' : `${name === 'bibtex' ? 'BibTeX' : name === 'github' ? 'GitHub' : name[0].toUpperCase() + name.slice(1)} | CROWS`;
  if (storySections.includes(hash)) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({behavior: 'instant', block: 'start'}));
  else if (scroll || changed) window.scrollTo({top: 0, behavior: 'instant'});
}
window.addEventListener('hashchange', () => showRoute({scroll: true}));
for (const tab of tabs) {
  tab.addEventListener('click', () => { if (location.hash === tab.hash) window.scrollTo({top: 0, behavior: 'instant'}); });
  tab.addEventListener('keydown', event => {
    const i = tabs.indexOf(tab);
    let next;
    if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    location.hash = tabs[next].hash;
  });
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
