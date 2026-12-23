import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, isOverdue, listInternTasks } from '../lib/tasks';

export default function Timeline() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!session?.uid) return;
    listInternTasks(session.uid).then(setTasks).catch(() => setTasks([]));
  }, [session?.uid]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const started = new Date(task.startAt).getTime() <= Date.now();
      const matchesQuery = !needle || (task.title || '').toLowerCase().includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'started' && started) ||
        (filter === 'scheduled' && !started) ||
        (filter === 'pending' && task.internStatus === 'pending') ||
        (filter === 'submitted' && task.internStatus !== 'pending') ||
        (filter === 'overdue' && task.internStatus === 'pending' && isOverdue(task));
      return matchesQuery && matchesFilter;
    });
  }, [tasks, query, filter]);

  return (
    <StudioShell title="Timeline" eyebrow="Intern studio">
      <section>
        <h1 className="font-headline text-headline-lg text-on-surface">Timeline</h1>
        <p className="font-body text-body-lg text-on-surface-variant">Assigned tasks start here on their start date and stay open until the due date.</p>
      </section>
      <div className="flex flex-col gap-gutter-md">
        <SearchField value={query} onChange={setQuery} placeholder="Search timeline" label="Search timeline" />
        <FilterPills
          label="Filter timeline"
          value={filter}
          onChange={setFilter}
          options={[
            ['all', 'All'],
            ['started', 'Started'],
            ['scheduled', 'Scheduled'],
            ['pending', 'Pending'],
            ['submitted', 'Submitted'],
            ['overdue', 'Overdue'],
          ]}
        />
      </div>
      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        {visible.length ? (
          visible.map((task) => {
            const started = new Date(task.startAt).getTime() <= Date.now();
            return (
              <Link key={task.id} to={`/tasks/${task.id}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <span>
                  <span className="block font-title text-title-md text-on-surface">{task.title}</span>
                  <span className="block font-body text-label-md text-on-surface-variant">
                    {formatDay(task.startAt)} – {formatDay(task.dueAt)}
                  </span>
                </span>
                <span className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-md text-primary">{started ? 'Timeline started' : 'Scheduled'}</span>
                  <StatusChip status={task.internStatus} />
                </span>
              </Link>
            );
          })
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">
            {tasks.length ? 'No tasks match these filters.' : 'No assigned tasks yet. New tasks will appear here when a mentor publishes them.'}
          </p>
        )}
      </article>
    </StudioShell>
  );
}
