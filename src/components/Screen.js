import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ScreenNotificationHost } from './NotificationMenu';
import { resolveRoute } from '../lib/routes';
import {
  authErrorMessage,
  clearSession,
  homePathForSession,
  sendPasswordReset,
  signIn,
  signInWithGoogle,
} from '../lib/auth';
import { applySessionIdentity } from '../lib/identity';
import { enhanceNavTree, prepareMainScroll, toggleNavGroup } from '../lib/navTree';
import {
  adaptMentorNotifications,
  applyQueryFilter,
  enhanceTimeline,
  handleScreenAction,
  simplifySideNav,
} from '../lib/screenActions';
import { useAuth } from './AuthProvider';
import StudioShell from './StudioShell';

const SHELLLESS_PATHS = new Set(['/sign-in', '/forgot-password', '/welcome', '/onboarding', '/lesson']);

export default function Screen({ title, script, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { session } = useAuth();
  const role = session?.role || (location.pathname.startsWith('/mentor') ? 'mentor' : 'intern');
  const useStudioShell = Boolean(session) && !SHELLLESS_PATHS.has(location.pathname);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyAnchor, setNotifyAnchor] = useState(null);
  const shellTitle = (title || 'Praxis').replace(/\s+[—-]\s+Praxis$/, '');

  const openNotifications = (anchor) => {
    const bell =
      anchor ||
      document.querySelector('header button[aria-label="Notifications"]') ||
      document.querySelector('button[aria-label="Notifications"]');
    setNotifyAnchor(bell);
    setNotifyOpen((current) => !current);
  };

  useEffect(() => {
    setNotifyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.title = title || 'Praxis';
  }, [title]);

  useLayoutEffect(() => {
    const root = document.querySelector('.min-h-screen');
    if (root) {
      if (!useStudioShell) {
        simplifySideNav(root, role);
        adaptMentorNotifications(root, role, location.pathname);
        enhanceNavTree(root, { role, pathname: location.pathname });
        prepareMainScroll(root);
      }
      applySessionIdentity(root, session, { chrome: !useStudioShell });
    }
  }, [location.pathname, role, session, useStudioShell]);

  useEffect(() => {
    if (script) {
      try {
        // Original Stitch screen scripts are self-contained IIFEs.
        // eslint-disable-next-line no-new-func
        new Function(script)();
      } catch (error) {
        console.error('Failed to run screen script', error);
      }
    }

    applyQueryFilter(location.search);
    enhanceTimeline(document);
    return undefined;
  }, [script, location.pathname, location.search]);

  const onClick = (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const navToggle = target.closest('.praxis-nav-toggle');
    if (navToggle) {
      event.preventDefault();
      toggleNavGroup(navToggle.closest('.praxis-nav-group'));
      return;
    }

    const googleBtn = target.closest('#google-signin');
    if (googleBtn) {
      event.preventDefault();
      if (googleBtn.disabled) return;
      googleBtn.disabled = true;
      const loginForm = document.getElementById('login-form');
      signInWithGoogle()
        .then((nextSession) => {
          if (nextSession) navigate(homePathForSession(nextSession));
        })
        .catch((error) => {
          const message = authErrorMessage(error);
          if (message && loginForm) setFormStatus(loginForm, message);
        })
        .finally(() => {
          googleBtn.disabled = false;
        });
      return;
    }

    const startBtn = target.closest('#start-assignment-btn');
    if (startBtn) {
      event.preventDefault();
      navigate('/tasks');
      return;
    }

    const submitBtn = target.closest('#submit-btn');
    if (submitBtn) {
      event.preventDefault();
      navigate('/submissions/confirmation');
      return;
    }

    const reviewQueueBtn = target.closest('button');
    if (
      reviewQueueBtn &&
      /review queue|submissions/i.test(reviewQueueBtn.textContent) &&
      !/view submission/i.test(reviewQueueBtn.textContent)
    ) {
      event.preventDefault();
      navigate('/mentor/submissions');
      return;
    }

    const notifyBtn = target.closest('button[aria-label="Notifications"]');
    if (notifyBtn) {
      event.preventDefault();
      openNotifications(notifyBtn);
      return;
    }

    const progressCard = target.closest('[data-component-id="card-elevated-progress"]');
    if (progressCard && role !== 'mentor') {
      navigate('/progress');
      return;
    }

    const profileChip = target.closest('[data-praxis-identity]');
    if (profileChip) {
      navigate(role === 'mentor' ? '/mentor/profile' : '/profile');
      return;
    }

    if (handleScreenAction(event, { pathname: location.pathname, role, navigate })) {
      event.preventDefault();
      return;
    }

    const internRow = target.closest('article, div, li, tr, a, button');
    if (
      location.pathname === '/mentor' &&
      internRow &&
      internRow.textContent.includes('Maya Lin') &&
      !target.closest('a[href^="#review"]') &&
      internRow.textContent.includes('7 of 12')
    ) {
      navigate('/mentor/interns');
      return;
    }

    const anchor = target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (!href.startsWith('#')) return;

    event.preventDefault();
    if (href === '#login' || href === '#sign-in') {
      clearSession().finally(() => navigate('/sign-in'));
      return;
    }
    if (href === '#notifications') {
      openNotifications();
      return;
    }
    navigate(resolveRoute(href, role, location.pathname));
  };

  const setFormStatus = (form, message, tone = 'error') => {
    const status = form.querySelector('#form-status') || document.getElementById('form-status') || document.getElementById('step1-error');
    if (!status) return;
    status.hidden = false;
    const text = status.querySelector('#form-status-text') || status.querySelector('span:last-child') || status;
    if (text) text.textContent = message;
    status.className =
      tone === 'error'
        ? 'rounded bg-error-container px-gutter-md py-3 flex items-center gap-gutter-sm'
        : 'rounded bg-surface-container-low px-gutter-md py-3 flex items-center gap-gutter-sm';
  };

  const onSubmit = async (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.id === 'login-form') {
      event.preventDefault();
      const email = form.email?.value?.trim() || '';
      const password = form.password?.value || '';
      if (!email || !password) return;
      try {
        const nextSession = await signIn(email, password);
        navigate(homePathForSession(nextSession));
      } catch (error) {
        setFormStatus(form, authErrorMessage(error));
      }
      return;
    }

    if (form.id === 'request-reset-form') {
      const email = form.querySelector('#reset-email-input')?.value?.trim() || '';
      if (!email || !email.includes('@')) return;
      try {
        await sendPasswordReset(email);
      } catch (error) {
        event.preventDefault();
        const step1Error = document.getElementById('step1-error');
        if (step1Error) {
          step1Error.hidden = false;
          step1Error.textContent = authErrorMessage(error);
        }
      }
    }
  };

  const body = (
    <div className={useStudioShell ? 'praxis-screen-embed' : 'min-h-screen'} onClick={onClick} onSubmit={onSubmit}>
      {children}
      {useStudioShell ? null : (
        <ScreenNotificationHost
          session={session}
          open={notifyOpen}
          anchorEl={notifyAnchor}
          onClose={() => setNotifyOpen(false)}
        />
      )}
    </div>
  );

  if (!useStudioShell) return body;

  return (
    <StudioShell title={shellTitle} flush>
      {body}
    </StudioShell>
  );
}
