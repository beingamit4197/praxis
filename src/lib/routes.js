const TASK_HASHES = new Set([
  'task-1',
  'task-2',
  'task-3',
  'task-pricing-page',
  'task-checkout-validation',
  'task-keyboard-focus',
  'task-modal-hook',
]);

const REVIEWED_TASK_HASHES = new Set(['task-landmark-audit', 'task-token-switch']);

const MENTOR_NOTIFICATION_MAP = {
  dashboard: '/mentor',
  'my-tasks': '/mentor/assignments',
  'view-all': '/mentor/assignments',
  'in-progress': '/mentor/submissions',
  submitted: '/mentor/submissions',
  'needs-revision': '/mentor/submissions',
  history: '/mentor/assignments',
  timeline: '/mentor',
  learn: '/mentor',
  lesson: '/mentor',
  notifications: '/mentor',
  profile: '/mentor/profile',
  onboarding: '/mentor',
  feedback: '/mentor/submissions',
  workspace: '/mentor/assignments',
  assignment: '/mentor/assignments',
  'coding-workspace': '/mentor/assignments',
  view: '/mentor/submissions',
};

export function resolveRoute(hash, role, pathname = '') {
  const intern = role !== 'mentor';
  const key = (hash || '').replace(/^#/, '');

  if (role === 'mentor' && pathname === '/notifications' && MENTOR_NOTIFICATION_MAP[key]) {
    return MENTOR_NOTIFICATION_MAP[key];
  }

  if (REVIEWED_TASK_HASHES.has(key)) return intern ? '/feedback' : '/mentor/submissions';
  if (TASK_HASHES.has(key) || key === 'assignment' || key === 'assignment-detail') {
    return intern ? '/tasks' : '/mentor/assignments';
  }

  switch (key) {
    case 'sign-in':
    case 'login':
      return '/sign-in';
    case 'reset-password':
      return '/forgot-password';
    case 'dashboard':
      return intern ? '/dashboard' : '/mentor';
    case 'intern-dashboard':
      return '/dashboard';
    case 'mentor-dashboard':
      return '/mentor';
    case 'my-tasks':
    case 'view-all':
      return intern ? '/tasks' : '/mentor/assignments';
    case 'in-progress':
      return '/tasks?filter=pending';
    case 'submitted':
      return intern ? '/tasks?filter=submitted' : '/mentor/assignments';
    case 'needs-revision':
      return intern ? '/submissions?filter=revision' : '/mentor/submissions';
    case 'history':
    case 'submission-history':
      return intern ? '/submissions' : '/mentor/assignments';
    case 'timeline':
      return '/timeline';
    case 'learn':
      return '/learn';
    case 'lesson':
      return '/lesson';
    case 'notifications':
      return intern ? '/dashboard' : '/mentor';
    case 'profile':
      return intern ? '/profile' : '/mentor/profile';
    case 'onboarding':
      return '/onboarding';
    case 'progress':
      return '/progress';
    case 'assignments':
      return '/mentor/assignments';
    case 'published':
      return '/mentor/assignments?filter=published';
    case 'drafts':
      return '/mentor/assignments?filter=draft';
    case 'closed':
      return '/mentor/assignments?filter=closed';
    case 'create-new':
    case 'create-assignment':
    case 'edit':
    case 'duplicate':
      return '/mentor/assignments/new';
    case 'overview':
    case 'publish':
      return '/mentor/assignments/overview';
    case 'reviews':
    case 'review':
    case 'review-1':
    case 'review-2':
    case 'review-3':
    case 'review-4':
      return '/mentor/submissions';
    case 'interns':
    case 'group-a':
    case 'group-b':
    case 'group-pod':
      return '/mentor/interns';
    case 'reports':
      return '/mentor/reports';
    case 'groups-batches':
    case 'manage-c4':
    case 'manage-c5':
    case 'archive-c3':
      return '/mentor/groups';
    case 'coding-workspace':
    case 'workspace':
      return intern ? '/tasks' : '/mentor/assignments';
    case 'feedback':
      return intern ? '/feedback' : '/mentor/submissions';
    case 'view':
      return intern ? '/feedback' : '/mentor/submissions';
    default:
      return intern ? '/dashboard' : '/mentor';
  }
}
