const INTERN_CHILDREN = {
  '#my-tasks': null,
};

const MENTOR_CHILDREN = {
  '#assignments': null,
};

const OPEN_BY_PATH = [
  ['/tasks', '#my-tasks'],
  ['/mentor/assignments', '#assignments'],
];

const ACTIVE_PARENT = [
  ['/dashboard', '#dashboard'],
  ['/progress', '#progress'],
  ['/timeline', '#timeline'],
  ['/learn', '#learn'],
  ['/lesson', '#learn'],
  ['/profile', '#profile'],
  ['/mentor', '#dashboard'],
  ['/mentor/submissions', '#reviews'],
  ['/mentor/interns', '#interns'],
  ['/mentor/groups', '#interns'],
  ['/mentor/reports', '#reports'],
  ['/mentor/profile', '#profile'],
];

const IDLE_CLASS = ['text-on-surface-variant', 'hover:bg-surface-container-low', 'hover:text-on-surface'];

function childList(items) {
  const list = document.createElement('ul');
  list.className = 'ml-5 pl-3.5 border-l border-outline-variant/50 flex flex-col gap-1 mt-1';
  items.forEach(([href, label]) => {
    const item = document.createElement('li');
    item.innerHTML = `<a href="${href}" class="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"><span class="flex items-center min-w-0"><span class="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span><span class="font-label text-label-md truncate">${label}</span></span></a>`;
    list.appendChild(item);
  });
  return list;
}

function setOpen(group, open) {
  group.classList.toggle('is-open', open);
  const toggle = group.querySelector('.praxis-nav-toggle');
  const trigger = group.querySelector(':scope > a');
  if (toggle) toggle.textContent = open ? 'remove' : 'add';
  if (trigger) trigger.setAttribute('aria-expanded', String(open));
}

export function toggleNavGroup(group) {
  if (!group) return;
  setOpen(group, !group.classList.contains('is-open'));
}

function wrapGroup(anchor, items) {
  if (anchor.closest('.praxis-nav-group')) return anchor.closest('.praxis-nav-group');

  const group = document.createElement('div');
  group.className = 'praxis-nav-group flex flex-col';
  group.dataset.navGroup = anchor.getAttribute('href') || '';

  const existingWrap = anchor.parentElement;
  const existingList = existingWrap?.querySelector(':scope > ul');
  const parent = existingList ? existingWrap : anchor;

  parent.parentElement.insertBefore(group, parent);
  group.appendChild(anchor);

  const children = document.createElement('div');
  children.className = 'praxis-nav-children';
  const inner = document.createElement('div');
  inner.className = 'praxis-nav-children-inner';
  inner.appendChild(existingList || childList(items));
  children.appendChild(inner);
  group.appendChild(children);

  if (existingList) existingWrap.remove();

  const icons = anchor.querySelectorAll('.material-symbols-outlined');
  const toggle = icons[icons.length - 1];
  if (toggle) {
    toggle.classList.add('praxis-nav-toggle');
    toggle.setAttribute('aria-hidden', 'true');
  }
  anchor.setAttribute('aria-expanded', 'false');
  return group;
}

function parentHrefForPath(pathname) {
  const match = ACTIVE_PARENT.find(([path]) => pathname === path || (path !== '/mentor' && pathname.startsWith(`${path}/`)));
  return match ? match[1] : null;
}

function syncActiveParent(nav, pathname) {
  const activeHref = parentHrefForPath(pathname);
  if (!activeHref) return;

  nav.querySelectorAll('a[href]').forEach((anchor) => {
    if (anchor.closest('.praxis-nav-children')) return;
    const active = anchor.getAttribute('href') === activeHref;
    anchor.classList.toggle('bg-secondary-container/60', active);
    anchor.classList.toggle('text-on-secondary-container', active);
    IDLE_CLASS.forEach((cls) => anchor.classList.toggle(cls, !active));
    if (active) anchor.classList.remove('text-on-surface');
    else if (!anchor.classList.contains('text-on-surface-variant')) anchor.classList.add('text-on-surface-variant');
  });
}

export function enhanceNavTree(root, { role, pathname }) {
  const nav = root.querySelector('aside[aria-label="Primary navigation"] nav[aria-label="Workspace"]');
  if (!nav || nav.dataset.praxisTree === 'true') return;
  nav.dataset.praxisTree = 'true';

  const childrenByHref = role === 'mentor' ? MENTOR_CHILDREN : INTERN_CHILDREN;
  Object.entries(childrenByHref).forEach(([href, items]) => {
    const anchor = nav.querySelector(`:scope > a[href="${href}"], :scope > div > a[href="${href}"]`);
    if (!anchor) return;
    if (!items && !anchor.parentElement?.querySelector(':scope > ul')) return;
    wrapGroup(anchor, items || []);
  });

  root.querySelectorAll('aside[aria-label="Primary navigation"] a').forEach((anchor) => {
    if (anchor.closest('.praxis-nav-group') || anchor.closest('.praxis-nav-children')) return;
    const icon = anchor.querySelector('.material-symbols-outlined:last-child');
    if (icon && (icon.textContent.trim() === 'add' || icon.textContent.trim() === 'remove')) icon.remove();
  });

  const active = OPEN_BY_PATH.find(([path]) => pathname === path || pathname.startsWith(`${path}/`));
  nav.querySelectorAll('.praxis-nav-group').forEach((group) => {
    setOpen(group, Boolean(active && group.dataset.navGroup === active[1]));
  });

  syncActiveParent(nav, pathname);
}

export function prepareMainScroll(root) {
  const aside = root.querySelector('aside[aria-label="Primary navigation"]');
  const column = aside?.nextElementSibling;
  const main = column?.querySelector('main');
  if (!column || !main) return;
  column.classList.add('praxis-main-column');
  main.classList.add('praxis-main-scroll');
}

