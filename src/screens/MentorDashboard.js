import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import SubmissionReply from '../components/SubmissionReply';
import GlassMark from '../components/GlassMark';
import PraxisButton from '../components/PraxisButton';
import { FilterPills } from '../components/ListFilters';
import { useAuth } from '../components/AuthProvider';
import { firstNameFromSession } from '../lib/auth';
import { formatDay, listMentorSubmissions, listMentorTasks, needsMentorReply, submissionStatus, submissionsForMentor } from '../lib/tasks';

export default function MentorDashboard() {
  const { session } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState('reply');
  const [keptIds, setKeptIds] = useState([]);

  useEffect(() => {
    if (!session?.uid) return;
    Promise.all([listMentorTasks(session), listMentorSubmissions()])
      .then(([nextTasks, nextSubmissions]) => {
        setTasks(nextTasks);
        setSubmissions(submissionsForMentor(nextSubmissions, session));
      })
      .catch(() => {});
  }, [session]);

  const waiting = submissions.filter((item) => needsMentorReply(item)).length;
  const visible = useMemo(() => {
    return submissions.filter((item) => {
      if (keptIds.includes(item.id) || filter === 'all') return true;
      if (filter === 'reply') return needsMentorReply(item);
      return submissionStatus(item) === filter;
    });
  }, [submissions, filter, keptIds]);

  const changeFilter = (next) => {
    setKeptIds([]);
    setFilter(next);
  };

  const updateSubmission = (next) => {
    setKeptIds((current) => (current.includes(next.id) ? current : [...current, next.id]));
    setSubmissions((current) => current.map((item) => (item.id === next.id ? { ...item, ...next } : item)));
  };

  const submissionTabs = [
    ['reply', 'Needs reply'],
    ['all', 'All'],
    ['received', 'Received'],
    ['revision', 'Needs revision'],
    ['complete', 'Complete'],
  ];

  return (
    <StudioShell title="Dashboard" eyebrow="Mentor studio">
      <div className="praxis-list-stage relative min-h-full shrink-0">
      <div className="praxis-list-stage-content praxis-list-stage-content--dashboard flex flex-col gap-gutter-xl">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">Hello, {firstNameFromSession(session)}</h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            {waiting} submission{waiting === 1 ? '' : 's'} waiting for a reply.
          </p>
        </div>
        <PraxisButton to="/mentor/assignments/new">Create task</PraxisButton>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="assignment" label="Published tasks" size={48} plate="tilt" />
          <p className="font-label text-label-md text-on-surface-variant">Published tasks</p>
          <p className="font-headline text-headline-lg text-on-surface">{tasks.length}</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="assignment_turned_in" label="Submissions" size={48} plate="tilt" color="mint" />
          <p className="font-label text-label-md text-on-surface-variant">Submissions</p>
          <p className="font-headline text-headline-lg text-on-surface">{submissions.length}</p>
        </article>
        <article className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-sm">
          <GlassMark icon="group" label="Assigned intern seats" size={48} plate="tilt" color="deep" />
          <p className="font-label text-label-md text-on-surface-variant">Assigned intern seats</p>
          <p className="font-headline text-headline-lg text-on-surface">
            {tasks.reduce((sum, task) => sum + (task.assignedInternIds?.length || 0), 0)}
          </p>
        </article>
      </section>

      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">Latest submissions</h2>
          <FilterPills
            label="Filter latest submissions"
            value={filter}
            onChange={changeFilter}
            options={submissionTabs}
          />
        </div>
        {visible.slice(0, 8).map((item) => (
          <div key={item.id} className="rounded-md bg-surface-container-low/70 px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-lg">
              <span className="min-w-0 flex-1">
                <Link to={`/mentor/submissions/${item.id}`} className="block font-title text-title-md text-on-surface hover:text-primary">
                  {item.taskTitle}
                </Link>
                <Link to={`/mentor/interns/${item.internId}`} className="mt-1 block font-body text-label-md text-on-surface-variant hover:text-primary">
                  {item.internName || item.internEmail}
                </Link>
              </span>
              <span className="flex items-center gap-gutter-md shrink-0 pt-0.5">
                <StatusChip status={submissionStatus(item)} />
                <Link to={`/mentor/submissions/${item.id}`} className="font-label text-label-md text-primary">
                  Open
                </Link>
              </span>
            </div>
            <SubmissionReply submission={item} compact onSent={updateSubmission} />
          </div>
        ))}
        {!visible.length ? (
          <p className="font-body text-body-md text-on-surface-variant">
            {submissions.length ? 'No submissions match this filter.' : 'No submissions yet.'}
          </p>
        ) : null}
      </article>

      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">Recent tasks</h2>
        {tasks.slice(0, 5).map((task) => (
          <Link key={task.id} to={`/mentor/assignments/${task.id}`} className="rounded-md bg-surface-container-low/70 py-3 pl-gutter-md pr-52 flex items-center justify-between gap-gutter-md">
            <span className="font-title text-title-md text-on-surface">{task.title}</span>
            <span className="font-label text-label-md text-on-surface-variant shrink-0">Due {formatDay(task.dueAt)}</span>
          </Link>
        ))}
        {!tasks.length ? <p className="font-body text-body-md text-on-surface-variant">Create a PDF task to get started.</p> : null}
      </article>
      </div>
        <img
          src="/images/revenue-bro.svg"
          alt=""
          aria-hidden="true"
          className="praxis-corner-art praxis-corner-art--revenue"
        />
      </div>
    </StudioShell>
  );
}
