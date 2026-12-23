import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { formatDay, getTask, listMentorSubmissions, submissionStatus } from '../lib/tasks';
import { getPraxisFileUrl } from '../lib/files';

export default function AdminAssignmentOverview() {
  const { taskId } = useParams();
  const [task, setTask] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let active = true;
    getTask(taskId)
      .then(async (next) => {
        if (!active) return;
        setTask(next);
        if (next?.pdf?.id) setPdfUrl(await getPraxisFileUrl(next.pdf.id));
        const all = await listMentorSubmissions();
        if (active) setSubmissions(all.filter((item) => item.taskId === taskId));
      })
      .catch(() => setError('Could not load this task.'));
    return () => {
      active = false;
    };
  }, [taskId]);

  const visibleInterns = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (task?.assignedInterns || []).filter((intern) => {
      const submission = submissions.find((item) => item.internId === intern.uid);
      const status = submissionStatus(submission);
      const haystack = `${intern.displayName || ''} ${intern.email || ''}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesFilter = filter === 'all' || (filter === 'pending' ? status === 'pending' : status !== 'pending' && (filter === 'submitted' || status === filter));
      return matchesQuery && matchesFilter;
    });
  }, [task, submissions, query, filter]);

  return (
    <StudioShell title={task?.title || 'Task'} eyebrow="Mentor studio">
      <Link to="/mentor/assignments" className="font-label text-label-md text-on-surface-variant hover:text-primary w-fit">
        All assignments
      </Link>
      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}
      {task ? (
        <>
          <section className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-headline-lg text-on-surface">{task.title}</h1>
            <p className="font-body text-body-lg text-on-surface-variant">{task.description || 'No extra brief was added.'}</p>
            <p className="font-body text-body-md text-on-surface-variant">
              Starts {formatDay(task.startAt)} · Due {formatDay(task.dueAt)}
            </p>
          </section>

          <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">Task PDF</h2>
            {pdfUrl ? (
              <>
                <iframe title={task.pdf?.name || 'Task PDF'} src={pdfUrl} className="w-full h-[480px] rounded-md bg-surface-container-low" />
                <a href={pdfUrl} download={task.pdf?.name || 'task.pdf'} className="font-label text-label-md text-primary w-fit">
                  Download {task.pdf?.name || 'PDF'}
                </a>
              </>
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">Loading PDF…</p>
            )}
          </article>

          <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">Assigned interns</h2>
            <SearchField value={query} onChange={setQuery} placeholder="Search assigned intern" label="Search assigned interns" />
            <FilterPills
              label="Filter assigned interns"
              value={filter}
              onChange={setFilter}
              options={[
                ['all', 'All'],
                ['pending', 'Pending'],
                ['submitted', 'Submitted'],
                ['received', 'Received'],
                ['revision', 'Needs revision'],
                ['complete', 'Complete'],
              ]}
            />
            {visibleInterns.length ? (
              visibleInterns.map((intern) => {
                const submission = submissions.find((item) => item.internId === intern.uid);
                return (
                  <div key={intern.uid} className="flex items-center justify-between gap-gutter-md rounded-md bg-surface-container-low/70 px-gutter-md py-3">
                    <Link to={`/mentor/interns/${intern.uid}`} className="min-w-0">
                      <span className="block font-title text-title-md text-on-surface hover:text-primary">{intern.displayName}</span>
                      <span className="block font-body text-label-md text-on-surface-variant">{intern.email}</span>
                    </Link>
                    <span className="flex items-center gap-gutter-sm shrink-0">
                      <StatusChip status={submissionStatus(submission)} />
                      {submission ? (
                        <PraxisButton size="sm" variant="secondary" to={`/mentor/submissions/${submission.id}`}>
                          View submission
                        </PraxisButton>
                      ) : null}
                    </span>
                  </div>
                );
              })
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">No assigned interns match these filters.</p>
            )}
          </article>
        </>
      ) : (
        <p className="font-body text-body-md text-on-surface-variant">Loading task…</p>
      )}
    </StudioShell>
  );
}
