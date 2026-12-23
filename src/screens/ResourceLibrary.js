import { useEffect, useMemo, useState } from 'react';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, listInternTasks } from '../lib/tasks';
import { formatFileSize, getPraxisFileUrl } from '../lib/files';

export default function ResourceLibrary() {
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
      .catch(() => setError('Could not load your library.'))
      .finally(() => setLoading(false));
  }, [session?.uid]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const haystack = `${task.title || ''} ${task.pdf?.name || ''} ${task.description || ''}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'pending' && task.internStatus === 'pending') ||
        (filter === 'submitted' && task.internStatus !== 'pending');
      return matchesQuery && matchesFilter;
    });
  }, [tasks, query, filter]);

  const download = async (task) => {
    if (!task.pdf?.id) return;
    const url = await getPraxisFileUrl(task.pdf.id);
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = task.pdf.name || 'task.pdf';
    link.click();
  };

  return (
    <StudioShell title="Learn & library" eyebrow="Intern studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Learn & library</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          PDF briefs from the tasks assigned to you.
        </p>
      </section>

      <div className="flex flex-col gap-gutter-md">
        <SearchField value={query} onChange={setQuery} placeholder="Search task briefs" label="Search library" />
        <FilterPills
          label="Filter library"
          value={filter}
          onChange={setFilter}
          options={[
            ['all', 'All'],
            ['pending', 'Pending'],
            ['submitted', 'Submitted'],
          ]}
        />
      </div>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        {visible.length ? (
          visible.map((task) => (
            <article key={task.id} className="rounded-md bg-surface-container-low/70 px-gutter-md py-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
              <div className="min-w-0">
                <h2 className="font-title text-title-md text-on-surface">{task.title}</h2>
                <p className="font-body text-label-md text-on-surface-variant">
                  {task.pdf?.name || 'PDF brief'}
                  {task.pdf?.size ? ` · ${formatFileSize(task.pdf.size)}` : ''}
                  {' · '}Due {formatDay(task.dueAt)}
                </p>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <StatusChip status={task.internStatus} />
                {task.pdf?.id ? (
                  <PraxisButton size="sm" variant="secondary" onClick={() => download(task)}>
                    Download
                  </PraxisButton>
                ) : null}
                <PraxisButton size="sm" to={`/tasks/${task.id}`}>
                  Open
                </PraxisButton>
              </div>
            </article>
          ))
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">
            {loading ? 'Loading briefs…' : tasks.length ? 'No briefs match these filters.' : 'Assigned task PDFs will show up here.'}
          </p>
        )}
      </section>
    </StudioShell>
  );
}
