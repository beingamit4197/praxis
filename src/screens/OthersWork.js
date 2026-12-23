import { useEffect, useState } from 'react';
import CustomSelect from '../components/CustomSelect';
import PraxisButton from '../components/PraxisButton';
import StatusChip from '../components/StatusChip';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';
import { formatFileSize } from '../lib/files';
import { formatDay, listInternExtraWork, listMentorUsers, submissionStatus, submitExtraWork } from '../lib/tasks';

export default function OthersWork() {
  const { session } = useAuth();
  const [mentors, setMentors] = useState([]);
  const [items, setItems] = useState([]);
  const [mentorId, setMentorId] = useState('');
  const [title, setTitle] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const load = () => {
    if (!session?.uid) return Promise.resolve();
    return Promise.all([listMentorUsers(), listInternExtraWork(session.uid)]).then(([nextMentors, nextItems]) => {
      setMentors(nextMentors);
      setItems(nextItems);
      setMentorId((current) => current || nextMentors[0]?.uid || '');
    });
  };

  useEffect(() => {
    load().catch(() => setError('Could not load extra work.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.uid]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setStatus('');
    try {
      await submitExtraWork({ session, mentorId, title, pdfFile, githubUrl, liveUrl, photoFiles: photos, note });
      setTitle('');
      setPdfFile(null);
      setPhotos([]);
      setGithubUrl('');
      setLiveUrl('');
      setNote('');
      setStatus('Extra work submitted.');
      await load();
    } catch (err) {
      setError(err?.message || 'Could not submit this work.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <StudioShell title="Others" eyebrow="Intern studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Others</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Submit extra work that was not assigned as a task. Choose the mentor who should receive it.
        </p>
      </section>

      {error ? <p role="alert" className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <form onSubmit={onSubmit} className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Title</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What extra work did you complete?"
            className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface"
          />
        </label>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Mentor</span>
          <CustomSelect
            value={mentorId}
            onChange={setMentorId}
            label="Mentor"
            placeholder="Choose a mentor"
            options={mentors.map((mentor) => ({
              value: mentor.uid,
              label: mentor.displayName || mentor.email,
            }))}
          />
        </div>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">PDF</span>
          <input type="file" accept="application/pdf" onChange={(event) => setPdfFile(event.target.files?.[0] || null)} />
          {pdfFile ? <span className="font-body text-label-md text-on-surface-variant">{pdfFile.name} · {formatFileSize(pdfFile.size)}</span> : null}
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">GitHub link</span>
          <input type="url" value={githubUrl} onChange={(event) => setGithubUrl(event.target.value)} placeholder="https://github.com/you/project" className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Live link</span>
          <input type="url" value={liveUrl} onChange={(event) => setLiveUrl(event.target.value)} placeholder="https://your-site.example" className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Photos or screenshots</span>
          <input type="file" accept="image/*" multiple onChange={(event) => setPhotos(Array.from(event.target.files || []))} />
          {photos.length ? <span className="font-body text-label-md text-on-surface-variant">{photos.length} image{photos.length === 1 ? '' : 's'} selected</span> : null}
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Note</span>
          <textarea rows="3" value={note} onChange={(event) => setNote(event.target.value)} className="w-full p-gutter-md rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
        </label>
        <div className="flex items-center gap-gutter-md">
          <PraxisButton type="submit" disabled={saving}>
            {saving ? 'Submitting…' : 'Submit extra work'}
          </PraxisButton>
          {status ? <span className="font-label text-label-md text-primary">{status}</span> : null}
        </div>
      </form>

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">Submitted extra work</h2>
        {items.length ? (
          items.map((item) => {
            const mentor = mentors.find((entry) => entry.uid === item.mentorId);
            return (
              <article key={item.id} className="rounded-md bg-surface-container-low/70 px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <span>
                    <span className="block font-title text-title-md text-on-surface">{item.taskTitle}</span>
                    <span className="block font-body text-label-md text-on-surface-variant">
                      {mentor?.displayName || mentor?.email || 'Mentor'} · {formatDay(item.submittedAt)}
                    </span>
                  </span>
                  <StatusChip status={submissionStatus(item)} />
                </div>
                {item.githubUrl ? <p className="font-body text-label-md text-primary break-all">GitHub: {item.githubUrl}</p> : null}
                {item.liveUrl ? <p className="font-body text-label-md text-primary break-all">Live: {item.liveUrl}</p> : null}
                {item.note ? <p className="font-body text-body-md text-on-surface-variant">{item.note}</p> : null}
                {item.mentorMessage ? <p className="font-body text-body-md text-on-surface">{item.mentorMessage}</p> : null}
              </article>
            );
          })
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">No extra work submitted yet.</p>
        )}
      </section>
    </StudioShell>
  );
}
