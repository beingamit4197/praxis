import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import StudioShell from '../components/StudioShell';
import PraxisButton from '../components/PraxisButton';
import { FilterPills, SearchField, SelectField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, isOverdue, listInternUsers, listMentorTasks } from '../lib/tasks';

function dueSoon(task) {
  const due = task?.dueAt ? new Date(task.dueAt) : null;
  if (!due || Number.isNaN(due.getTime()) || isOverdue(task)) return false;
  return due.getTime() - Date.now() <= 7 * 24 * 60 * 60 * 1000;
}

export default function AllAssignments() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [interns, setInterns] = useState([]);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [internId, setInternId] = useState('all');

  useEffect(() => {
    if (!session?.uid) return;
    Promise.all([listMentorTasks(session), listInternUsers()])
      .then(([nextTasks, nextInterns]) => {
        setTasks(nextTasks);
        setInterns(nextInterns);
      })
      .catch(() => setError('Could not load tasks.'));
  }, [session]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesQuery = !needle || (task.title || '').toLowerCase().includes(needle);
      const matchesIntern = internId === 'all' || task.assignedInternIds?.includes(internId);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'overdue' && isOverdue(task)) ||
        (filter === 'soon' && dueSoon(task));
      return matchesQuery && matchesIntern && matchesFilter;
    });
  }, [tasks, query, filter, internId]);

  return (
    <StudioShell title="Assignments" eyebrow="Mentor studio">
      <div className="praxis-list-stage relative min-h-full shrink-0">
        <div className="praxis-list-stage-content flex flex-col gap-gutter-xl">
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">Assignments</h1>
              <p className="font-body text-body-lg text-on-surface-variant">Published PDF tasks assigned to interns.</p>
            </div>
            <PraxisButton to="/mentor/assignments/new">Create task</PraxisButton>
          </section>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col lg:flex-row gap-gutter-sm">
              <SearchField value={query} onChange={setQuery} placeholder="Search assignments" label="Search assignments" />
              <SelectField
                value={internId}
                onChange={setInternId}
                label="Filter assignments by intern"
                options={[
                  { value: 'all', label: 'All interns' },
                  ...interns.map((intern) => ({ value: intern.uid, label: intern.displayName || intern.email })),
                ]}
              />
            </div>
            <FilterPills
              label="Filter assignments"
              value={filter}
              onChange={setFilter}
              options={[
                ['all', 'All'],
                ['soon', 'Due this week'],
                ['overdue', 'Overdue'],
              ]}
            />
          </div>

          {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

          <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
            {visible.length ? (
              visible.map((task) => (
                <Link key={task.id} to={`/mentor/assignments/${task.id}`} className="rounded-md bg-surface-container-low/70 hover:bg-surface-container-low px-gutter-md py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <span>
                    <span className="block font-title text-title-md text-on-surface">{task.title}</span>
                    <span className="block font-body text-label-md text-on-surface-variant">
                      {task.assignedInterns?.length || 0} intern{(task.assignedInterns?.length || 0) === 1 ? '' : 's'} · Due {formatDay(task.dueAt)}
                      {isOverdue(task) ? ' · Overdue' : ''}
                    </span>
                  </span>
                  <span className="font-label text-label-md text-primary">Open</span>
                </Link>
              ))
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">
                {tasks.length ? 'No assignments match these filters.' : 'No tasks yet. Create a task and assign it to an intern.'}
              </p>
            )}
          </article>
        </div>

        <div className="praxis-corner-art-clip" aria-hidden="true">
          <img
            src="/images/notebook-bro.svg"
            alt=""
            className="praxis-corner-art praxis-corner-art--notebook"
          />
        </div>
      </div>
    </StudioShell>
  );
}
