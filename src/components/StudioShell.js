import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { NotificationBell } from './NotificationMenu';
import PraxisLogo from './PraxisLogo';
import { clearSession, initialsFromSession, roleLabel } from '../lib/auth';

const INTERN_NAV = [
  { to: '/tasks', label: 'My tasks', icon: 'check_circle' },
  { to: '/others', label: 'Others', icon: 'note_add' },
  { to: '/dashboard', label: 'Dashboard', icon: 'space_dashboard' },
  { to: '/progress', label: 'My progress', icon: 'trending_up' },
  { to: '/timeline', label: 'Timeline', icon: 'calendar_today' },
  { to: '/learn', label: 'Learn & library', icon: 'menu_book' },
  { to: '/profile', label: 'Profile', icon: 'person' },
];

const MENTOR_NAV = [
  { to: '/mentor/assignments', label: 'Assignments', icon: 'assignment' },
  { to: '/mentor/assignments/new', label: 'Create task', icon: 'add' },
  { to: '/mentor', label: 'Dashboard', icon: 'space_dashboard' },
  { to: '/mentor/submissions', label: 'Submissions', icon: 'assignment_turned_in' },
  { to: '/mentor/interns', label: 'Interns & cohorts', icon: 'group' },
  { to: '/mentor/reports', label: 'Reports', icon: 'insights' },
  { to: '/mentor/profile', label: 'Profile', icon: 'person' },
];

function Avatar({ session, size = 'w-9 h-9' }) {
  return (
    <span className={`${size} rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 font-label text-label-md`}>
      {session?.photoURL ? (
        <img src={session.photoURL} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
      ) : (
        initialsFromSession(session)
      )}
    </span>
  );
}

export default function StudioShell({ title, eyebrow, flush = false, children }) {
  const navigate = useNavigate();
  const { session } = useAuth();
  const mentor = session?.role === 'mentor';
  const nav = mentor ? MENTOR_NAV : INTERN_NAV;

  const onSignOut = async () => {
    await clearSession();
    navigate('/sign-in', { replace: true });
  };

  return (
    <div className="h-dvh w-full relative bg-surface flex overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>

      <aside aria-label="Primary navigation" className="relative z-20 w-[280px] shrink-0 h-dvh sticky top-0 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[8px_0_32px_-12px_rgba(6,125,104,0.08)] flex border-r border-outline-variant/25 overflow-y-auto">
        <div className="flex-1 min-w-0 p-gutter-md flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-lg">
            <NavLink
              to={mentor ? '/mentor' : '/dashboard'}
              className="flex items-center gap-gutter-sm px-1 pt-1"
              aria-label="Praxis home"
            >
              <PraxisLogo size={32} decorative />
              <span className="font-headline text-title-md text-on-surface tracking-tight">Praxis</span>
            </NavLink>

            <div className="flex items-center gap-gutter-sm px-1">
              <Avatar session={session} />
              <div className="min-w-0 flex flex-col">
                <span className="font-label text-label-lg text-on-surface truncate">{session?.displayName}</span>
                <span className="font-body text-label-sm text-on-surface-variant truncate">{session?.email}</span>
              </div>
            </div>

            <nav className="flex flex-col gap-gutter-xs" aria-label="Workspace">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/mentor' || item.to === '/dashboard' || item.to === '/mentor/assignments'}
                  className={({ isActive }) =>
                    `flex items-center gap-gutter-sm px-2.5 py-2.5 rounded-md transition-colors ${
                      isActive
                        ? 'bg-secondary-container/60 text-on-secondary-container'
                        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                    }`
                  }
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-label-md truncate">{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="rounded-md bg-surface-container-low hover:bg-surface-container px-3 py-2.5 flex items-center gap-gutter-sm text-on-surface"
          >
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-md">Sign out</span>
          </button>
        </div>
      </aside>

      <div className="relative z-10 flex-1 min-w-0 min-h-0 h-dvh flex flex-col praxis-main-column">
        <header className="sticky top-0 z-10 bg-surface-container-lowest/65 backdrop-blur-md px-gutter-xl py-gutter-md flex items-center justify-between">
          <div className="flex items-center gap-gutter-md min-w-0">
            <PraxisLogo size={28} decorative />
            <span className="font-label text-label-md text-on-surface-variant">{eyebrow || (mentor ? 'Mentor studio' : 'Intern studio')}</span>
            {title ? (
              <>
                <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true"></span>
                <span className="font-label text-label-md text-on-surface truncate">{title}</span>
              </>
            ) : null}
          </div>
          <div className="flex items-center gap-gutter-md">
            <NotificationBell session={session} />
            <button
              type="button"
              onClick={() => navigate(mentor ? '/mentor/profile' : '/profile')}
              className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface max-w-[240px]"
            >
              <Avatar session={session} size="w-8 h-8" />
              <span className="min-w-0 hidden sm:flex flex-col items-start">
                <span className="font-label text-label-md text-on-surface truncate max-w-[140px]">{session?.displayName}</span>
                <span className="font-body text-label-sm text-on-surface-variant">{roleLabel(session?.role)}</span>
              </span>
            </button>
          </div>
        </header>
        <main
          className={
            flush
              ? 'praxis-main-scroll flex-1 min-h-0'
              : 'praxis-main-scroll flex-1 min-h-0 px-gutter-xl py-gutter-xl max-w-[1120px] w-full mx-auto flex flex-col gap-gutter-xl'
          }
        >
          {children}
        </main>
      </div>
    </div>
  );
}
