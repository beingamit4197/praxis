import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';
import { firstNameFromSession } from '../lib/auth';
import { formatDay, listInternTasks } from '../lib/tasks';

export default function InternDashboard() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!session?.uid) return undefined;
    let active = true;
    setLoaded(false);
    listInternTasks(session.uid)
      .then((nextTasks) => {
        if (!active) return;
        setTasks(nextTasks);
        setLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setTasks([]);
        setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [session?.uid]);

  const pending = tasks.filter((task) => task.internStatus === 'pending' || task.internStatus === 'revision');
  const next = pending[0];
  const updates = tasks.filter((task) => task.mentorMessage);
  const showEmpty = loaded && pending.length === 0;

  return (
    <StudioShell title="Dashboard" eyebrow="Intern studio">
      <section>
        <h1 className="font-headline text-headline-lg text-on-surface">Hello, {firstNameFromSession(session)}</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          {loaded ? `${pending.length} pending task${pending.length === 1 ? '' : 's'} assigned to you.` : 'Loading your tasks…'}
        </p>
      </section>

      {next ? (
        <article className="rounded-lg bg-gradient-to-r from-deep-teal via-primary-container to-mint-teal p-gutter-xl text-on-primary flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div>
            <p className="font-label text-label-md text-on-primary-container">Next due</p>
            <h2 className="font-headline text-headline-md">{next.title}</h2>
            <p className="font-body text-body-md text-on-primary-container">Due {formatDay(next.dueAt)} · {next.pdf?.name || 'PDF attached'}</p>
          </div>
          <PraxisButton to={`/tasks/${next.id}`} variant="secondary">
            Open task
          </PraxisButton>
        </article>
      ) : null}

      {showEmpty ? (
        <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col items-center text-center gap-gutter-md">
          <img
            src="/images/empty-bro.svg"
            alt=""
            aria-hidden="true"
            className="praxis-empty-art"
          />
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-title-lg text-on-surface">No tasks right now</h2>
            <p className="font-body text-body-md text-on-surface-variant">When a mentor assigns a task, it will show up here.</p>
          </div>
        </article>
      ) : (
        <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface">Pending tasks</h2>
          {pending.length ? (
            pending.map((task) => (
              <Link key={task.id} to={`/tasks/${task.id}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">{task.title}</span>
                <span className="flex items-center gap-gutter-sm">
                  <StatusChip status={task.internStatus} />
                  <span className="font-label text-label-md text-on-surface-variant">Due {formatDay(task.dueAt)}</span>
                </span>
              </Link>
            ))
          ) : (
            <p className="font-body text-body-md text-on-surface-variant">{loaded ? 'Assigned tasks will show up here.' : 'Loading tasks…'}</p>
          )}
        </article>
      )}

      {updates.length ? (
        <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface">Mentor updates</h2>
          {updates.map((task) => (
            <Link key={task.id} to={`/tasks/${task.id}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex flex-col gap-1">
              <span className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-on-surface">{task.title}</span>
                <StatusChip status={task.internStatus} />
              </span>
              <span className="font-body text-body-md text-on-surface-variant">{task.mentorMessage}</span>
            </Link>
          ))}
        </article>
      ) : null}
    </StudioShell>
  );
}
