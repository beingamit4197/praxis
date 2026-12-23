import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GlassMark from '../components/GlassMark';
import PersonAvatar from '../components/PersonAvatar';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import { FilterPills, SearchField, SelectField } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { formatDay, listAllTasks, listInternUsers, listMentorSubmissions, submissionStatus, submissionsForMentor, usersById } from '../lib/tasks';

function isOnTime(submission, task) {
  if (!submission?.submittedAt || !task?.dueAt) return false;
  const submitted = new Date(submission.submittedAt);
  const due = new Date(task.dueAt);
  if (Number.isNaN(submitted.getTime()) || Number.isNaN(due.getTime())) return false;
  due.setHours(23, 59, 59, 999);
  return submitted.getTime() <= due.getTime();
}

export default function ReportsAnalytics() {
  const { session } = useAuth();
  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [internId, setInternId] = useState('all');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!session?.uid) return;
    Promise.all([listInternUsers(), listAllTasks(), listMentorSubmissions()])
      .then(([nextInterns, nextTasks, nextSubmissions]) => {
        setInterns(nextInterns);
        setTasks(nextTasks);
        setSubmissions(submissionsForMentor(nextSubmissions, session));
      })
      .catch(() => setError('Could not load reports.'))
      .finally(() => setLoading(false));
  }, [session]);

  const profiles = useMemo(() => usersById(interns), [interns]);
  const scopedTasks = useMemo(
    () => (internId === 'all' ? tasks : tasks.filter((task) => task.assignedInternIds?.includes(internId))),
    [tasks, internId]
  );
  const scopedSubmissions = useMemo(
    () => (internId === 'all' ? submissions : submissions.filter((item) => item.internId === internId)),
    [submissions, internId]
  );
  const tasksById = useMemo(() => Object.fromEntries(tasks.map((task) => [task.id, task])), [tasks]);

  const assignedSeats = scopedTasks.reduce((sum, task) => {
    if (internId === 'all') return sum + (task.assignedInternIds?.length || 0);
    return sum + 1;
  }, 0);
  const submittedSeats = scopedTasks.reduce((sum, task) => {
    const submittedIds = new Set(scopedSubmissions.filter((item) => item.taskId === task.id).map((item) => item.internId));
    if (internId === 'all') {
      return sum + (task.assignedInternIds || []).filter((id) => submittedIds.has(id)).length;
    }
    return sum + (submittedIds.has(internId) ? 1 : 0);
  }, 0);
  const pendingSeats = Math.max(assignedSeats - submittedSeats, 0);
  const submissionRate = assignedSeats ? Math.round((submittedSeats / assignedSeats) * 100) : 0;
  const onTimeCount = scopedSubmissions.filter((item) => isOnTime(item, tasksById[item.taskId])).length;
  const onTimeRate = scopedSubmissions.length ? Math.round((onTimeCount / scopedSubmissions.length) * 100) : 0;

  const internRows = (internId === 'all' ? interns : interns.filter((intern) => intern.uid === internId)).map((intern) => {
    const assigned = tasks.filter((task) => task.assignedInternIds?.includes(intern.uid)).length;
    const submitted = submissions.filter((item) => item.internId === intern.uid && item.kind !== 'extra').length;
    return { intern, assigned, submitted, pending: Math.max(assigned - submitted, 0) };
  });

  const visibleSubmissions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return scopedSubmissions.filter((item) => {
      const intern = profiles[item.internId];
      const haystack = `${item.taskTitle || ''} ${intern?.displayName || item.internName || ''} ${intern?.email || item.internEmail || ''}`.toLowerCase();
      const status = submissionStatus(item);
      const matchesStatus = statusFilter === 'all' || (statusFilter === 'reply' ? status === 'submitted' : status === statusFilter);
      return matchesStatus && (!needle || haystack.includes(needle));
    });
  }, [scopedSubmissions, profiles, query, statusFilter]);

  return (
    <StudioShell title="Reports" eyebrow="Mentor studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Reports</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Live counts from published tasks, assigned interns, and submitted work.
        </p>
      </section>

      <div className="flex flex-col lg:flex-row gap-gutter-sm">
        <SearchField value={query} onChange={setQuery} placeholder="Search submissions in reports" label="Search reports" />
        <SelectField
          value={internId}
          onChange={setInternId}
          label="Filter reports by intern"
          options={[
            { value: 'all', label: 'All interns' },
            ...interns.map((intern) => ({ value: intern.uid, label: intern.displayName || intern.email })),
          ]}
        />
      </div>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        <article className="rounded-lg bg-gradient-to-br from-mint-teal/20 via-surface-container-lowest to-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="group" label="Interns" size={48} plate="tilt" />
          <p className="font-label text-label-md text-on-surface-variant">Interns</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : internId === 'all' ? interns.length : 1}</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="assignment" label="Published tasks" size={48} plate="tilt" color="mint" />
          <p className="font-label text-label-md text-on-surface-variant">Published tasks</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : scopedTasks.length}</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="insights" label="Submission rate" size={48} plate="tilt" color="deep" />
          <p className="font-label text-label-md text-on-surface-variant">Submission rate</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : `${submissionRate}%`}</p>
          <p className="font-body text-label-md text-on-surface-variant">{submittedSeats} of {assignedSeats} assigned seats</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="schedule" label="On-time submissions" size={48} plate="tilt" />
          <p className="font-label text-label-md text-on-surface-variant">On-time submissions</p>
          <p className="font-headline text-headline-lg text-on-surface">{loading ? '—' : `${onTimeRate}%`}</p>
          <p className="font-body text-label-md text-on-surface-variant">{pendingSeats} still pending</p>
        </article>
      </section>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">Task completion</h2>
        {scopedTasks.length ? (
          scopedTasks.map((task) => {
            const assigned = internId === 'all' ? task.assignedInternIds?.length || 0 : 1;
            const submitted = internId === 'all'
              ? new Set(submissions.filter((item) => item.taskId === task.id).map((item) => item.internId)).size
              : scopedSubmissions.some((item) => item.taskId === task.id) ? 1 : 0;
            const pct = assigned ? Math.round((submitted / assigned) * 100) : 0;
            return (
              <Link key={task.id} to={`/mentor/assignments/${task.id}`} className="flex flex-col gap-gutter-xs">
                <span className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-on-surface truncate">{task.title}</span>
                  <span className="font-label text-label-md text-primary tabular-nums shrink-0">
                    {submitted}/{assigned} · Due {formatDay(task.dueAt)}
                  </span>
                </span>
                <span className="h-3 w-full rounded-full bg-surface-container-low overflow-hidden">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }}></span>
                </span>
              </Link>
            );
          })
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">{loading ? 'Loading tasks…' : 'No published tasks yet.'}</p>
        )}
      </section>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">Intern progress</h2>
        {internRows.length ? (
          internRows.map(({ intern, assigned, submitted, pending }) => (
            <Link key={intern.uid} to={`/mentor/interns/${intern.uid}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex items-center gap-gutter-md">
              <PersonAvatar name={intern.displayName} email={intern.email} photoURL={intern.photoURL} />
              <span className="min-w-0 flex-1">
                <span className="block font-title text-title-md text-on-surface truncate">{intern.displayName || intern.email}</span>
                <span className="block font-body text-label-md text-on-surface-variant truncate">{intern.email}</span>
              </span>
              <span className="font-label text-label-md text-on-surface-variant shrink-0">
                {submitted}/{assigned} submitted · {pending} pending
              </span>
            </Link>
          ))
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">{loading ? 'Loading interns…' : 'No interns yet.'}</p>
        )}
      </section>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">Latest submissions</h2>
        <FilterPills
          label="Filter report submissions"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            ['all', 'All'],
            ['reply', 'Needs reply'],
            ['received', 'Received'],
            ['revision', 'Needs revision'],
            ['complete', 'Complete'],
          ]}
        />
        {visibleSubmissions.length ? (
          visibleSubmissions.slice(0, 8).map((item) => {
            const intern = profiles[item.internId];
            return (
              <Link key={item.id} to={`/mentor/submissions/${item.id}`} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex items-center gap-gutter-md">
                <PersonAvatar name={intern?.displayName || item.internName} email={intern?.email || item.internEmail} photoURL={intern?.photoURL} />
                <span className="min-w-0 flex-1">
                  <span className="block font-title text-title-md text-on-surface truncate">{item.taskTitle}</span>
                  <span className="block font-body text-label-md text-on-surface-variant truncate">
                    {intern?.displayName || item.internName || item.internEmail} · {intern?.email || item.internEmail}
                  </span>
                </span>
                <StatusChip status={submissionStatus(item)} />
              </Link>
            );
          })
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">
            {loading ? 'Loading submissions…' : scopedSubmissions.length ? 'No submissions match these filters.' : 'No submissions yet.'}
          </p>
        )}
      </section>
    </StudioShell>
  );
}
