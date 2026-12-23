import {
  firstNameFromSession,
  initialsFromSession,
  roleLabel,
} from './auth';

function greetingPrefix() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function fillAvatar(node, session, className) {
  if (!node) return;
  node.className = className;
  node.replaceChildren();
  if (session.photoURL) {
    const image = document.createElement('img');
    image.src = session.photoURL;
    image.alt = '';
    image.referrerPolicy = 'no-referrer';
    image.className = 'w-full h-full object-cover';
    node.appendChild(image);
    return;
  }
  node.textContent = initialsFromSession(session);
}

function applySidebarIdentity(root, session) {
  const aside = root.querySelector('aside[aria-label="Primary navigation"]');
  if (!aside) return;

  const header = aside.querySelector('.flex.items-start.justify-between');
  const name = aside.querySelector('.font-label.text-label-lg');
  const email = aside.querySelector('.font-body.text-label-sm');
  if (name) {
    name.textContent = session.displayName;
    name.title = session.displayName;
  }
  if (email) {
    email.textContent = session.email;
    email.title = session.email;
  }
  if (!header) return;

  header.classList.add('items-center');
  const copy = header.querySelector('.min-w-0.flex.flex-col');
  if (copy && !header.querySelector('[data-praxis-avatar]')) {
    const wrap = document.createElement('div');
    wrap.className = 'flex items-center gap-gutter-sm min-w-0';
    const avatar = document.createElement('span');
    avatar.dataset.praxisAvatar = 'true';
    wrap.appendChild(avatar);
    header.insertBefore(wrap, copy);
    wrap.appendChild(copy);
  }

  fillAvatar(
    header.querySelector('[data-praxis-avatar]'),
    session,
    'w-9 h-9 rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 font-label text-label-md'
  );
}

function applyHeaderIdentity(root, session) {
  root.querySelectorAll('header').forEach((header) => {
    if (header.closest('aside, main, section, article')) return;

    const notify = header.querySelector('button[aria-label="Notifications"]');
    const cluster = notify?.parentElement || header.querySelector(':scope > div:last-child') || header;

    let chip = header.querySelector('[data-praxis-identity]');
    if (!chip) {
      chip = document.createElement('button');
      chip.type = 'button';
      chip.dataset.praxisIdentity = 'true';
      chip.className =
        'inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface max-w-[240px]';
      if (notify && notify.parentElement === cluster) cluster.insertBefore(chip, notify);
      else cluster.appendChild(chip);
    }

    chip.title = session.displayName;
    chip.replaceChildren();

    const avatar = document.createElement('span');
    fillAvatar(
      avatar,
      session,
      'w-8 h-8 rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 font-label text-label-sm'
    );

    const copy = document.createElement('span');
    copy.className = 'min-w-0 hidden sm:flex flex-col items-start';
    const name = document.createElement('span');
    name.className = 'font-label text-label-md text-on-surface truncate max-w-[140px]';
    name.textContent = session.displayName;
    const role = document.createElement('span');
    role.className = 'font-body text-label-sm text-on-surface-variant truncate max-w-[140px]';
    role.textContent = roleLabel(session.role);
    copy.appendChild(name);
    copy.appendChild(role);

    chip.appendChild(avatar);
    chip.appendChild(copy);
  });
}

function applyProfileIdentity(root, session) {
  const nameInput = root.querySelector('#intern-name, #mentor-name');
  const emailInput = root.querySelector('#intern-email, #mentor-email');
  if (nameInput) nameInput.value = session.displayName;
  if (emailInput) emailInput.value = session.email;

  root.querySelectorAll('.w-14.h-14.rounded-full').forEach((avatar) => {
    fillAvatar(
      avatar,
      session,
      'w-14 h-14 rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0'
    );
  });

  root.querySelectorAll('span, p').forEach((node) => {
    const text = (node.textContent || '').trim();
    if (text === 'Frontend Intern · Cohort 04' || text === 'Staff Mentor · Cohort Admin') {
      node.textContent = `${roleLabel(session.role)} · Cohort 04`;
    }
  });
}

function applyGreetingIdentity(root, session) {
  const firstName = firstNameFromSession(session);
  root.querySelectorAll('h1').forEach((heading) => {
    const text = heading.textContent || '';
    if (/^Good (morning|afternoon|evening), /.test(text)) {
      heading.textContent = `${greetingPrefix()}, ${firstName}`;
    }
  });

  root.querySelectorAll('span').forEach((node) => {
    if ((node.textContent || '').trim() === 'Welcome, Maya') {
      node.textContent = `Welcome, ${firstName}`;
    }
  });
}

export function applySessionIdentity(root, session, { chrome = true } = {}) {
  if (!root || !session?.email) return;
  if (chrome) {
    applySidebarIdentity(root, session);
    applyHeaderIdentity(root, session);
  }
  applyProfileIdentity(root, session);
  applyGreetingIdentity(root, session);
}
