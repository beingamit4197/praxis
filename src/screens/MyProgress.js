import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GlassMark from '../components/GlassMark';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, isOverdue, listInternTasks } from '../lib/tasks';

export default function MyProgress() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.uid) return;
    listInternTasks(session.uid)
      .then(setTasks)
      .catch(() => setError('Could not load your progress.'))
      .finally(() => setLoading(false));
  }, [session?.uid]);

  const submitted = tasks.filter((task) => task.internStatus !== 'pending').length;
  const pending = tasks.filter((task) => task.internStatus === 'pending').length;
  const complete = tasks.filter((task) => task.internStatus === 'complete').length;
  const overdue = tasks.filter((task) => task.internStatus === 'pending' && isOverdue(task)).length;
  const rate = tasks.length ? Math.round((submitted / tasks.length) * 100) : 0;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesQuery = !needle || (task.title || '').toLowerCase().includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'submitted' && task.internStatus !== 'pending') ||
        (filter === 'overdue' && task.internStatus === 'pending' && isOverdue(task)) ||
        task.internStatus === filter;
      return matchesQuery && matchesFilter;
    });
  }, [tasks, query, filter]);

  return (
    <StudioShell title="My progress" eyebrow="Intern studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">My progress</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Live counts from the tasks assigned to you and the work you have submitted.
        </p>
      </section>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="assignment" label="Assigned" size={48} plate="tilt" />
          <p className="font-label text-label-md text-on-surface-variant">Assigned</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : tasks.length}</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="upload_file" label="Submitted" size={48} plate="tilt" color="mint" />
          <p className="font-label text-label-md text-on-surface-variant">Submitted</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : submitted}</p>
          <p className="font-body text-label-md text-on-surface-variant">{rate}% of assigned tasks</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="pending_actions" label="Pending" size={48} plate="tilt" color="deep" />
          <p className="font-label text-label-md text-on-surface-variant">Pending</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : pending}</p>
          <p className="font-body text-label-md text-on-surface-variant">{overdue} overdue</p>
        </article>
        <article className="rounded-lg bg-gradient-to-br from-mint-teal/20 via-surface-container-lowest to-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="task_alt" label="Marked complete" size={48} plate="tilt" />
          <p className="font-label text-label-md text-on-surface-variant">Marked complete</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : complete}</p>
        </article>
      </section>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface">Submission progress</h2>
          <span className="font-label text-label-md text-primary tabular-nums">{submitted}/{tasks.length || 0}</span>
        </div>
        <span className="h-3 w-full rounded-full bg-surface-container-low overflow-hidden">
          <span className="block h-full rounded-full bg-primary" style={{ width: `${rate}%` }}></span>
        </span>
      </section>

      <div className="flex flex-col gap-gutter-md">
        <SearchField value={query} onChange={setQuery} placeholder="Search your progress" label="Search progress" />
        <FilterPills
          label="Filter progress"
          value={filter}
          onChange={setFilter}
          options={[
            ['all', 'All'],
            ['pending', 'Pending'],
            ['submitted', 'Submitted'],
            ['received', 'Received'],
            ['revision', 'Needs revision'],
            ['complete', 'Complete'],
            ['overdue', 'Overdue'],
          ]}
        />
      </div>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        {visible.length ? (
          visible.map((task) => (
            <Link key={task.id} to={`/tasks/${task.id}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="min-w-0">
                <span className="block font-title text-title-md text-on-surface">{task.title}</span>
                <span className="block font-body text-label-md text-on-surface-variant">
                  Due {formatDay(task.dueAt)}
                  {task.internStatus === 'pending' && isOverdue(task) ? ' · Overdue' : ''}
                </span>
                {task.mentorMessage ? (
                  <span className="block font-body text-label-sm text-primary mt-1">{task.mentorMessage}</span>
                ) : null}
              </span>
              <StatusChip status={task.internStatus} />
            </Link>
          ))
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">
            {loading ? 'Loading progress…' : tasks.length ? 'No tasks match these filters.' : 'Assigned tasks will show up here.'}
          </p>
        )}
      </section>
    </StudioShell>
  );
}
