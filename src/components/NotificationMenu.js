import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import GlassMark from './GlassMark';
import { listNotifications, markNotificationRead, markNotificationsRead } from '../lib/tasks';

function asDate(value) {
  if (!value) return null;
  if (value.toDate) return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function relativeTime(value) {
  const date = asDate(value);
  if (!date) return '';
  const delta = Date.now() - date.getTime();
  const minutes = Math.max(0, Math.round(delta / 60000));
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function destinationFor(item, role) {
  if ((item.type === 'task_submitted' || item.type === 'extra_submitted') && item.submissionId) {
    return `/mentor/submissions/${item.submissionId}`;
  }
  if (item.type === 'submission_reply' && String(item.taskId || '').startsWith('extra:')) {
    return '/others';
  }
  if (item.type === 'submission_reply' && item.taskId) {
    return `/tasks/${item.taskId}`;
  }
  if (item.taskId && !String(item.taskId).startsWith('extra:')) {
    return role === 'mentor' ? `/mentor/assignments/${item.taskId}` : `/tasks/${item.taskId}`;
  }
  if (item.type === 'cohost_accepted' || item.type === 'cohost_declined') {
    return '/mentor/interns';
  }
  return '';
}

function useNotificationItems(session) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    if (!session?.uid) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      setItems(await listNotifications(session.uid));
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 30000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.uid]);

  return { items, setItems, loading, refresh };
}

function NotificationPanel({
  open,
  items,
  loading,
  session,
  anchorRect,
  onClose,
  onItemsChange,
}) {
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const titleId = useId();
  const unread = items.filter((item) => !item.read).length;

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(frame);
    }
    setShown(false);
    const timer = window.setTimeout(() => setMounted(false), 180);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const onPointer = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      if (event.target.closest?.('[data-praxis-notify-trigger]')) return;
      onClose();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [open, onClose]);

  if (!mounted || !anchorRect) return null;

  const width = Math.min(380, window.innerWidth - 24);
  const top = Math.min(anchorRect.bottom + 10, window.innerHeight - 120);
  const left = Math.max(12, Math.min(anchorRect.right - width, window.innerWidth - width - 12));

  const openItem = async (item) => {
    if (!item.read) {
      onItemsChange(items.map((entry) => (entry.id === item.id ? { ...entry, read: true } : entry)));
      markNotificationRead(item.id).catch(() => {});
    }
    onClose();
    const path = destinationFor(item, session?.role);
    if (path) navigate(path);
  };

  const markAll = async () => {
    const unreadIds = items.filter((item) => !item.read).map((item) => item.id);
    if (!unreadIds.length) return;
    onItemsChange(items.map((item) => ({ ...item, read: true })));
    markNotificationsRead(unreadIds).catch(() => {});
  };

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={`praxis-notify-panel ${shown ? 'is-open' : ''}`}
      style={{ top, left, width }}
    >
      <div className="flex items-center justify-between gap-gutter-md px-gutter-md pt-gutter-md pb-gutter-sm">
        <div>
          <h2 id={titleId} className="font-headline text-title-lg text-on-surface">
            Notifications
          </h2>
          <p className="font-body text-label-md text-on-surface-variant">
            {unread ? `${unread} unread` : 'You are up to date'}
          </p>
        </div>
        {unread ? (
          <button
            type="button"
            onClick={markAll}
            className="font-label text-label-md text-primary hover:text-primary-container"
          >
            Mark all read
          </button>
        ) : null}
      </div>

      <div className="praxis-notify-list px-gutter-sm pb-gutter-sm">
        {loading && !items.length ? (
          <p className="px-gutter-md py-gutter-lg font-body text-body-md text-on-surface-variant">Loading…</p>
        ) : items.length ? (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item)}
              className={`praxis-notify-item w-full text-left rounded-md px-gutter-md py-3 ${
                item.read ? 'bg-transparent' : 'bg-mint-teal/10'
              }`}
            >
              <span className="flex items-start gap-gutter-sm">
                <span
                  className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${item.read ? 'bg-outline-variant' : 'bg-primary'}`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-gutter-sm">
                    <span className="font-title text-title-md text-on-surface">{item.title}</span>
                    <span className="font-label text-label-sm text-on-surface-variant shrink-0">
                      {relativeTime(item.createdAt)}
                    </span>
                  </span>
                  <span className="block font-body text-body-md text-on-surface-variant mt-0.5">{item.body}</span>
                </span>
              </span>
            </button>
          ))
        ) : (
          <div className="px-gutter-md py-gutter-xl text-center">
            <GlassMark icon="notifications" label="Notifications" size={48} plate="tilt" />
            <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">No notifications yet.</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export function NotificationBell({ session }) {
  const triggerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState(null);
  const { items, setItems, loading, refresh } = useNotificationItems(session);
  const unread = items.filter((item) => !item.read).length;

  const toggle = async () => {
    const next = !open;
    if (next) {
      setAnchorRect(triggerRef.current?.getBoundingClientRect() || null);
      await refresh();
    }
    setOpen(next);
  };

  useEffect(() => {
    if (!open) return undefined;
    const update = () => setAnchorRect(triggerRef.current?.getBoundingClientRect() || null);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-praxis-notify-trigger="true"
        aria-label="Notifications"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
      >
        <GlassMark icon="notifications" label="Notifications" size={36} />
        {unread ? (
          <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary font-label text-[10px] leading-4 text-center">
            {unread > 9 ? '9+' : unread}
          </span>
        ) : null}
      </button>
      <NotificationPanel
        open={open}
        items={items}
        loading={loading}
        session={session}
        anchorRect={anchorRect}
        onClose={() => setOpen(false)}
        onItemsChange={setItems}
      />
    </>
  );
}

export function ScreenNotificationHost({ session, open, anchorEl, onClose }) {
  const { items, setItems, loading, refresh } = useNotificationItems(session);
  const [anchorRect, setAnchorRect] = useState(null);
  const unread = items.filter((item) => !item.read).length;

  useEffect(() => {
    document.querySelectorAll('button[aria-label="Notifications"]').forEach((button) => {
      button.dataset.praxisNotifyTrigger = 'true';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-expanded', String(open));
      let badge = button.querySelector('[data-praxis-notify-badge]');
      if (!unread) {
        badge?.remove();
        return;
      }
      if (!badge) {
        badge = document.createElement('span');
        badge.dataset.praxisNotifyBadge = 'true';
        badge.className =
          'absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary font-label text-[10px] leading-4 text-center';
        button.classList.add('relative');
        button.appendChild(badge);
      }
      badge.textContent = unread > 9 ? '9+' : String(unread);
    });
  }, [open, unread, session?.uid]);

  useEffect(() => {
    if (!open) return undefined;
    refresh();
    const update = () => setAnchorRect(anchorEl?.getBoundingClientRect() || null);
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, anchorEl]);

  return (
    <NotificationPanel
      open={open}
      items={items}
      loading={loading}
      session={session}
      anchorRect={anchorRect}
      onClose={onClose}
      onItemsChange={setItems}
    />
  );
}
