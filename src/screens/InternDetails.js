import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CoHostPanel from '../components/CoHostPanel';
import PersonAvatar from '../components/PersonAvatar';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import {
  formatDay,
  getInternUser,
  isOverdue,
  listAllTasks,
  listInternSubmissions,
  listInternTasks,
  listInternUsers,
  listMentorSubmissions,
  submissionStatus,
} from '../lib/tasks';

function internName(intern) {
  return intern?.displayName || intern?.email || 'Intern';
}

function InternList() {
  const { session } = useAuth();
  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!session?.uid) return;
    Promise.all([listInternUsers(), listAllTasks(), listMentorSubmissions()])
      .then(([nextInterns, nextTasks, nextSubmissions]) => {
        setInterns(nextInterns);
        setTasks(nextTasks);
        setSubmissions(nextSubmissions);
      })
      .catch(() => setError('Could not load interns.'))
      .finally(() => setLoading(false));
  }, [session?.uid]);

  const rows = useMemo(
    () =>
      interns.map((intern) => {
        const assigned = tasks.filter((task) => task.assignedInternIds?.includes(intern.uid)).length;
        const submitted = submissions.filter((item) => item.internId === intern.uid && item.kind !== 'extra').length;
        return { intern, assigned, submitted, pending: Math.max(assigned - submitted, 0) };
      }),
    [interns, tasks, submissions]
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter(({ intern, pending, assigned }) => {
      const haystack = `${intern.displayName || ''} ${intern.email || ''}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'pending' && pending > 0) ||
        (filter === 'caught' && assigned > 0 && pending === 0) ||
        (filter === 'none' && assigned === 0);
      return matchesQuery && matchesFilter;
    });
  }, [rows, query, filter]);

  return (
    <StudioShell title="Interns & cohorts" eyebrow="Mentor studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Interns & cohorts</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          {loading ? 'Loading interns…' : `${interns.length} intern${interns.length === 1 ? '' : 's'} in the studio.`}
        </p>
      </section>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <div className="flex flex-col gap-gutter-md">
        <SearchField value={query} onChange={setQuery} placeholder="Search intern name or email" label="Search interns" />
        <FilterPills
          label="Filter interns"
          value={filter}
          onChange={setFilter}
          options={[
            ['all', 'All'],
            ['pending', 'Has pending'],
            ['caught', 'All submitted'],
            ['none', 'No tasks yet'],
          ]}
        />
      </div>

      <CoHostPanel session={session} />

      <section aria-label="All interns" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface">All interns</h2>
          <span className="font-label text-label-md text-on-surface-variant tabular-nums">{visible.length}</span>
        </div>
        {visible.length ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-md">
            {visible.map(({ intern, assigned, submitted, pending }) => (
              <Link
                key={intern.uid}
                to={`/mentor/interns/${intern.uid}`}
                className="rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low p-gutter-md flex items-center gap-gutter-md"
              >
                <PersonAvatar name={intern.displayName} email={intern.email} photoURL={intern.photoURL} size="w-14 h-14" textClass="font-headline text-title-md" />
                <span className="min-w-0 flex-1">
                  <span className="block font-title text-title-md text-on-surface truncate">{internName(intern)}</span>
                  <span className="block font-body text-label-md text-on-surface-variant truncate">{intern.email || 'No email'}</span>
                  <span className="block font-body text-label-sm text-on-surface-variant mt-1">
                    {assigned} assigned · {submitted} submitted · {pending} pending
                  </span>
                </span>
                <span className="font-label text-label-md text-primary shrink-0">Assignments</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">
            {loading ? 'Loading interns…' : rows.length ? 'No interns match these filters.' : 'No interns yet. An intern needs to sign in and choose the intern role first.'}
          </p>
        )}
      </section>
    </StudioShell>
  );
}

function InternProfile({ internId }) {
  const [intern, setIntern] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let active = true;
    Promise.all([getInternUser(internId), listInternTasks(internId), listInternSubmissions(internId)])
      .then(([nextIntern, nextTasks, nextSubmissions]) => {
        if (!active) return;
        setIntern(nextIntern);
        setTasks(nextTasks);
        setSubmissions(nextSubmissions);
      })
      .catch(() => setError('Could not load this intern.'));
    return () => {
      active = false;
    };
  }, [internId]);

  const submitted = submissions.filter((item) => item.kind !== 'extra').length;
  const assigned = tasks.length;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const submission = submissions.find((item) => item.taskId === task.id);
      const status = submissionStatus(submission);
      const matchesQuery = !needle || (task.title || '').toLowerCase().includes(needle);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'overdue' && status === 'pending' && isOverdue(task)) ||
        status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [tasks, submissions, query, filter]);

  return (
    <StudioShell title={internName(intern)} eyebrow="Mentor studio">
      <Link to="/mentor/interns" className="font-label text-label-md text-on-surface-variant hover:text-primary w-fit">
        All interns
      </Link>
      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}
      {intern ? (
        <>
          <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex items-center gap-gutter-lg">
            <PersonAvatar name={intern.displayName} email={intern.email} photoURL={intern.photoURL} size="w-16 h-16" textClass="font-headline text-title-lg" />
            <div className="min-w-0">
              <h1 className="font-headline text-headline-lg text-on-surface truncate">{internName(intern)}</h1>
              <p className="font-body text-body-md text-on-surface-variant truncate">{intern.email || 'No email'}</p>
              <p className="font-body text-label-md text-on-surface-variant mt-1">Every assignment given to this intern.</p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)]">
              <p className="font-label text-label-md text-on-surface-variant">Assigned tasks</p>
              <p className="font-headline text-headline-lg text-on-surface">{assigned}</p>
            </article>
            <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)]">
              <p className="font-label text-label-md text-on-surface-variant">Submitted</p>
              <p className="font-headline text-headline-lg text-on-surface">{submitted}</p>
            </article>
            <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)]">
              <p className="font-label text-label-md text-on-surface-variant">Pending</p>
              <p className="font-headline text-headline-lg text-on-surface">{Math.max(assigned - submitted, 0)}</p>
            </article>
          </section>

          <div className="flex flex-col gap-gutter-md">
            <SearchField value={query} onChange={setQuery} placeholder="Search this intern's assignments" label="Search assignments" />
            <FilterPills
              label="Filter this intern's assignments"
              value={filter}
              onChange={setFilter}
              options={[
                ['all', 'All'],
                ['pending', 'Pending'],
                ['submitted', 'Needs reply'],
                ['received', 'Received'],
                ['revision', 'Needs revision'],
                ['complete', 'Complete'],
                ['overdue', 'Overdue'],
              ]}
            />
          </div>

          <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-title-lg text-on-surface">Assignments</h2>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">{visible.length}</span>
            </div>
            {visible.length ? (
              visible.map((task) => {
                const submission = submissions.find((item) => item.taskId === task.id);
                const status = submissionStatus(submission);
                return (
                  <div key={task.id} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                    <span className="min-w-0">
                      <Link to={`/mentor/assignments/${task.id}`} className="block font-title text-title-md text-on-surface truncate hover:text-primary">
                        {task.title}
                      </Link>
                      <span className="block font-body text-label-md text-on-surface-variant">
                        Due {formatDay(task.dueAt)}
                        {status === 'pending' && isOverdue(task) ? ' · Overdue' : ''}
                      </span>
                      {submission?.mentorMessage ? (
                        <span className="block font-body text-label-sm text-on-surface-variant mt-1">{submission.mentorMessage}</span>
                      ) : null}
                    </span>
                    <span className="flex items-center gap-gutter-sm shrink-0">
                      <StatusChip status={status} />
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
              <p className="font-body text-body-md text-on-surface-variant">
                {tasks.length ? 'No assignments match these filters.' : 'No tasks assigned yet.'}
              </p>
            )}
          </section>
        </>
      ) : (
        <p className="font-body text-body-md text-on-surface-variant">{error ? '' : 'Loading intern…'}</p>
      )}
    </StudioShell>
  );
}

export default function InternDetails() {
  const { internId } = useParams();
  return internId ? <InternProfile internId={internId} /> : <InternList />;
}
