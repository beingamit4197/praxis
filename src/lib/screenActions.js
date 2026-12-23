const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function showToast(message) {
  const existing = document.getElementById('praxis-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'praxis-toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2400);
}

export function downloadText(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const MENTOR_NAV_REWRITES = [
  ['#my-tasks', '#assignments', 'Assignments'],
  ['#view-all', '#view-all', 'View all'],
  ['#in-progress', '#reviews', 'Submissions'],
  ['#submitted', '#published', 'Published'],
  ['#needs-revision', '#drafts', 'Drafts'],
  ['#history', '#closed', 'Closed'],
  ['#timeline', '#interns', 'Interns & Cohorts'],
  ['#learn', '#reports', 'Reports'],
  ['#onboarding', '#groups-batches', 'Groups & Batches'],
  ['#progress', '#reviews', 'Submissions'],
];

export function adaptMentorNotifications(root, role, pathname) {
  if (role !== 'mentor' || pathname !== '/notifications') return;
  const aside = root.querySelector('aside[aria-label="Primary navigation"]');
  if (!aside) return;

  MENTOR_NAV_REWRITES.forEach(([from, to, label]) => {
    aside.querySelectorAll(`a[href="${from}"]`).forEach((anchor) => {
      anchor.setAttribute('href', to);
      const text = Array.from(anchor.querySelectorAll('span')).find(
        (span) => !span.classList.contains('material-symbols-outlined') && span.textContent.trim()
      );
      if (text && label) text.textContent = label;
    });
  });
}

export function simplifySideNav(root, role) {
  const aside = root.querySelector('aside[aria-label="Primary navigation"]');
  if (!aside) return;

  const rail = Array.from(aside.children).find((child) =>
    child.querySelector?.('nav[aria-label="Quick sections"]')
  );
  if (rail) rail.remove();

  aside.classList.add('praxis-side-nav');
  aside.classList.remove('w-[304px]');

  if (role !== 'mentor' && !aside.querySelector('a[href="#progress"]')) {
    const dashboardLink = aside.querySelector('nav[aria-label="Workspace"] a[href="#dashboard"]');
    if (dashboardLink) {
      const progressLink = document.createElement('a');
      progressLink.href = '#progress';
      progressLink.className =
        'flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors';
      progressLink.innerHTML =
        '<span class="flex items-center gap-gutter-sm min-w-0"><span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">trending_up</span><span class="font-label text-label-md truncate">My progress</span></span>';
      dashboardLink.insertAdjacentElement('afterend', progressLink);
    }
  }

  const nav = aside.querySelector('nav[aria-label="Workspace"]');
  if (nav && !nav.querySelector('a[href="#profile"]')) {
    const profileLink = document.createElement('a');
    profileLink.href = '#profile';
    profileLink.className =
      'flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors';
    profileLink.innerHTML =
      '<span class="flex items-center gap-gutter-sm min-w-0"><span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">person</span><span class="font-label text-label-md truncate">Profile</span></span>';
    nav.appendChild(profileLink);
  }
}

export function applyQueryFilter(search) {
  const filter = new URLSearchParams(search).get('filter');
  if (!filter) return;
  if (typeof window.__praxisHistoryFilter === 'function') {
    window.__praxisHistoryFilter(filter);
    window.dispatchEvent(new CustomEvent('praxis-history-filter', { detail: filter }));
  }
}

export function enhanceTimeline(root) {
  const heading = Array.from(root.querySelectorAll('h2')).find((node) =>
    /2026|2025|January|February|March|April|May|June|July|August|September|October|November|December/.test(
      node.textContent || ''
    )
  );
  const prev = root.querySelector('button[aria-label="Previous month"]');
  const next = root.querySelector('button[aria-label="Next month"]');
  if (!heading || !prev || !next || heading.dataset.praxisBound === 'true') return;

  heading.dataset.praxisBound = 'true';
  let monthIndex = MONTHS.findIndex((month) => (heading.textContent || '').includes(month));
  let year = Number(((heading.textContent || '').match(/20\d{2}/) || ['2026'])[0]);
  if (monthIndex < 0) monthIndex = 11;

  const render = () => {
    heading.textContent = `${MONTHS[monthIndex]} ${year}`;
  };

  prev.addEventListener('click', () => {
    monthIndex -= 1;
    if (monthIndex < 0) {
      monthIndex = 11;
      year -= 1;
    }
    render();
  });

  next.addEventListener('click', () => {
    monthIndex += 1;
    if (monthIndex > 11) {
      monthIndex = 0;
      year += 1;
    }
    render();
  });
}

function buttonText(button) {
  return (button?.textContent || '').replace(/\s+/g, ' ').trim();
}

export function handleScreenAction(event, { pathname, role, navigate }) {
  const target = event.target;
  if (!(target instanceof Element)) return false;

  const historyRow = target.closest('.history-row');
  if (historyRow && !target.closest('a, button')) {
    navigate(historyRow.getAttribute('data-status') === 'revision' ? '/tasks' : '/feedback');
    return true;
  }

  const button = target.closest('button');
  if (!button) return false;

  const text = buttonText(button);
  const label = button.getAttribute('aria-label') || '';

  if (label === 'Search navigation') {
    const search = document.querySelector(
      '#task-search, #assignment-search, #library-search, #history-search, #intern-search, input[type="search"]'
    );
    if (search) {
      search.focus();
    } else {
      navigate(role === 'mentor' ? '/mentor/assignments' : '/tasks');
    }
    return true;
  }

  if (text.includes('Create assignment') || text.includes('Create new')) {
    navigate('/mentor/assignments/new');
    return true;
  }

  if (text.includes('Publish assignment') || text.includes('Publish task')) {
    navigate('/mentor/assignments');
    return true;
  }

  if (pathname === '/mentor/assignments/overview') {
    if (text === 'Review' || text.includes('Review queue') || text.includes('Submissions')) {
      navigate('/mentor/submissions');
      return true;
    }
    if (text === 'View') {
      navigate('/mentor/interns');
      return true;
    }
    if (text.includes('Remind') || text.includes('Send reminder')) {
      showToast('Reminder sent to pending interns');
      return true;
    }
  }

  if (text.includes('Review latest')) {
    navigate('/mentor/submissions');
    return true;
  }

  if (text === 'Message') {
    showToast('Message drafted for Maya Lin');
    return true;
  }

  if (text.includes('Create cohort')) {
    showToast('New cohort draft created');
    return true;
  }

  if (text === 'Manage' && pathname === '/mentor/profile') {
    navigate('/mentor/groups');
    return true;
  }

  if (text.includes('Export audit log')) {
    downloadText('praxis-audit-log.txt', 'Praxis mentor audit log\nExported from profile settings.\n');
    showToast('Audit log downloaded');
    return true;
  }

  if (text.includes('Download') || label.toLowerCase().includes('download')) {
    downloadText('praxis-resource.txt', 'Praxis learning resource\n');
    showToast('Download started');
    return true;
  }

  if (text.includes('Update avatar')) {
    showToast('Avatar stays as the current Praxis initials');
    return true;
  }

  return false;
}
