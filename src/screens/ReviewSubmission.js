import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PersonAvatar from '../components/PersonAvatar';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import SubmissionReply from '../components/SubmissionReply';
import { FilterPills, SearchField, SelectField } from '../components/ListFilters';
import { getInternUser, getSubmission, listInternUsers, listMentorSubmissions, submissionStatus, submissionsForMentor, usersById } from '../lib/tasks';
import { useAuth } from '../components/AuthProvider';
import { getPraxisFileUrl } from '../lib/files';

function SubmissionPdf({ url, title }) {
  const [interactive, setInteractive] = useState(false);

  return (
    <div className="relative">
      <iframe
        title={title}
        src={url}
        className={`w-full h-[420px] rounded-md bg-surface-container-low ${interactive ? '' : 'pointer-events-none'}`}
      />
      {interactive ? null : (
        <PraxisButton
          size="sm"
          variant="secondary"
          onClick={() => setInteractive(true)}
          className="absolute inset-x-0 bottom-3 mx-auto w-fit"
        >
          Use PDF controls
        </PraxisButton>
      )}
    </div>
  );
}

function SubmissionDetail({ submissionId }) {
  const [submission, setSubmission] = useState(null);
  const [intern, setIntern] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [photoUrls, setPhotoUrls] = useState([]);

  useEffect(() => {
    let active = true;
    getSubmission(submissionId).then(async (next) => {
      if (!active || !next) return;
      setSubmission(next);
      if (next.internId) {
        const profile = await getInternUser(next.internId).catch(() => null);
        if (active) setIntern(profile);
      }
      if (next.pdf?.id) setPdfUrl(await getPraxisFileUrl(next.pdf.id));
      const urls = [];
      for (const photo of next.photos || []) {
        urls.push({ name: photo.name, url: await getPraxisFileUrl(photo.id) });
      }
      if (active) setPhotoUrls(urls);
    });
    return () => {
      active = false;
    };
  }, [submissionId]);

  if (!submission) {
    return <p className="font-body text-body-md text-on-surface-variant">Loading submission…</p>;
  }

  const name = intern?.displayName || submission.internName || submission.internEmail;
  const email = intern?.email || submission.internEmail;

  return (
    <div className="praxis-review-scroll flex flex-col gap-gutter-xl min-h-0">
      <Link to="/mentor/submissions" className="font-label text-label-md text-on-surface-variant hover:text-primary w-fit">
        All submissions
      </Link>
      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col sm:flex-row sm:items-center gap-gutter-md">
        <PersonAvatar name={name} email={email} photoURL={intern?.photoURL} size="w-14 h-14" textClass="font-headline text-title-md" />
        <div className="min-w-0 flex-1">
          <h1 className="font-headline text-headline-lg text-on-surface">{submission.taskTitle}</h1>
          <Link to={`/mentor/interns/${submission.internId}`} className="font-body text-body-md text-on-surface truncate hover:text-primary">
            {name}
          </Link>
          <p className="font-body text-label-md text-on-surface-variant truncate">{email}</p>
        </div>
        <StatusChip status={submissionStatus(submission)} />
      </section>
      <SubmissionReply submission={submission} onSent={(next) => setSubmission((current) => ({ ...current, ...next }))} />
      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        {submission.githubUrl ? (
          <a href={submission.githubUrl} target="_blank" rel="noreferrer" className="font-label text-label-md text-primary break-all">
            GitHub: {submission.githubUrl}
          </a>
        ) : null}
        {submission.liveUrl ? (
          <a href={submission.liveUrl} target="_blank" rel="noreferrer" className="font-label text-label-md text-primary break-all">
            Live: {submission.liveUrl}
          </a>
        ) : null}
        {submission.note ? <p className="font-body text-body-md text-on-surface-variant">{submission.note}</p> : null}
        {pdfUrl ? (
          <>
            <SubmissionPdf url={pdfUrl} title={submission.pdf?.name || 'Submitted PDF'} />
            <a href={pdfUrl} download={submission.pdf?.name || 'submission.pdf'} className="font-label text-label-md text-primary w-fit">
              Download submitted PDF
            </a>
          </>
        ) : null}
        {photoUrls.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {photoUrls.map((photo) => (
              <img key={photo.url} src={photo.url} alt={photo.name} className="w-full rounded-md bg-surface-container-low" />
            ))}
          </div>
        ) : null}
      </article>
    </div>
  );
}

export default function ReviewSubmission() {
  const { submissionId } = useParams();
  const { session } = useAuth();
  const [items, setItems] = useState([]);
  const [profiles, setProfiles] = useState({});
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [internId, setInternId] = useState('all');

  useEffect(() => {
    if (submissionId) return;
    Promise.all([listMentorSubmissions(), listInternUsers()])
      .then(([nextItems, interns]) => {
        setItems(submissionsForMentor(nextItems, session));
        setProfiles(usersById(interns));
      })
      .catch(() => {
        setItems([]);
        setProfiles({});
      });
  }, [submissionId, session]);

  const internOptions = useMemo(
    () => Object.values(profiles).sort((a, b) => (a.displayName || a.email || '').localeCompare(b.displayName || b.email || '')),
    [profiles]
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const intern = profiles[item.internId];
      const name = intern?.displayName || item.internName || '';
      const email = intern?.email || item.internEmail || '';
      const haystack = `${item.taskTitle || ''} ${name} ${email}`.toLowerCase();
      const status = submissionStatus(item);
      const matchesFilter = filter === 'all' || (filter === 'reply' ? status === 'submitted' : status === filter);
      const matchesIntern = internId === 'all' || item.internId === internId;
      return matchesFilter && matchesIntern && (!needle || haystack.includes(needle));
    });
  }, [items, profiles, query, filter, internId]);

  return (
    <StudioShell title="Submissions" eyebrow="Mentor studio">
      {submissionId ? (
        <SubmissionDetail submissionId={submissionId} />
      ) : (
        <div className="praxis-list-stage relative min-h-full shrink-0">
          <div className="praxis-list-stage-content flex flex-col gap-gutter-xl">
            <section>
              <h1 className="font-headline text-headline-lg text-on-surface">Submissions</h1>
              <p className="font-body text-body-lg text-on-surface-variant">Intern PDFs, GitHub links, live links, and screenshots.</p>
            </section>
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col lg:flex-row gap-gutter-sm">
                <SearchField value={query} onChange={setQuery} placeholder="Search task or intern" label="Search submissions" />
                <SelectField
                  value={internId}
                  onChange={setInternId}
                  label="Filter by intern"
                  options={[
                    { value: 'all', label: 'All interns' },
                    ...internOptions.map((intern) => ({ value: intern.uid, label: intern.displayName || intern.email })),
                  ]}
                />
              </div>
              <FilterPills
                label="Filter submissions by status"
                value={filter}
                onChange={setFilter}
                options={[
                  ['all', 'All'],
                  ['reply', 'Needs reply'],
                  ['received', 'Received'],
                  ['revision', 'Needs revision'],
                  ['complete', 'Complete'],
                ]}
              />
            </div>
            <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
              {visible.length ? (
                visible.map((item) => {
                  const intern = profiles[item.internId];
                  const name = intern?.displayName || item.internName || item.internEmail;
                  const email = intern?.email || item.internEmail;
                  return (
                    <Link key={item.id} to={`/mentor/submissions/${item.id}`} className="rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low px-gutter-md py-gutter-md flex items-center gap-gutter-md">
                      <PersonAvatar name={name} email={email} photoURL={intern?.photoURL} size="w-12 h-12" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-title text-title-md text-on-surface truncate">
                          {item.taskTitle}
                          {item.kind === 'extra' ? ' · Extra work' : ''}
                        </span>
                        <span className="block font-body text-label-md text-on-surface truncate">{name}</span>
                        <span className="block font-body text-label-sm text-on-surface-variant truncate">{email}</span>
                      </span>
                      <StatusChip status={submissionStatus(item)} />
                    </Link>
                  );
                })
              ) : (
                <p className="font-body text-body-md text-on-surface-variant">
                  {items.length ? 'No submissions match these filters.' : 'No submissions yet.'}
                </p>
              )}
            </article>
          </div>
          <div className="praxis-corner-art-clip" aria-hidden="true">
            <img
              src="/images/completed-bro.svg"
              alt=""
              className="praxis-corner-art"
            />
          </div>
        </div>
      )}
    </StudioShell>
  );
}
