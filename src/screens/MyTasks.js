import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, isOverdue, listInternTasks } from '../lib/tasks';

export default function MyTasks() {
  const { session } = useAuth();
  const [params] = useSearchParams();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(params.get('filter') || 'all');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!session?.uid) return;
    listInternTasks(session.uid)
      .then(setTasks)
      .catch(() => setError('Could not load your tasks.'));
  }, [session?.uid]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesQuery = !needle || (task.title || '').toLowerCase().includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'overdue' && task.internStatus === 'pending' && isOverdue(task)) ||
        (filter === 'submitted' && task.internStatus !== 'pending') ||
        task.internStatus === filter;
      return matchesQuery && matchesFilter;
    });
  }, [tasks, filter, query]);

  return (
    <StudioShell title="My tasks" eyebrow="Intern studio">
      <section>
        <h1 className="font-headline text-headline-lg text-on-surface">My tasks</h1>
        <p className="font-body text-body-lg text-on-surface-variant">Assigned PDF tasks, pending work, and submissions.</p>
      </section>

      <div className="flex flex-col gap-gutter-md">
        <SearchField value={query} onChange={setQuery} placeholder="Search your tasks" label="Search tasks" />
        <FilterPills
          label="Filter tasks"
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

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        {visible.length ? (
          visible.map((task) => (
            <Link key={task.id} to={`/tasks/${task.id}`} className="rounded-md bg-surface-container-low/70 hover:bg-surface-container-low px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span>
                <span className="block font-title text-title-md text-on-surface">{task.title}</span>
                <span className="block font-body text-label-md text-on-surface-variant">
                  {task.pdf?.name || 'PDF attached'} · Due {formatDay(task.dueAt)}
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
          <p className="font-body text-body-md text-on-surface-variant">No tasks in this list yet.</p>
        )}
      </article>
    </StudioShell>
  );
}
