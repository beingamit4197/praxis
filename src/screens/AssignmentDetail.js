import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusChip from '../components/StatusChip';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';
import { formatDay, getSubmissionForTask, getTask, submissionStatus, submitTask } from '../lib/tasks';
import { formatFileSize, getPraxisFileUrl } from '../lib/files';

export default function AssignmentDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth();
  const [task, setTask] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [existing, setExisting] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getTask(taskId), getSubmissionForTask(taskId, session?.uid)])
      .then(async ([nextTask, submission]) => {
        if (!active) return;
        setTask(nextTask);
        setExisting(submission);
        if (submission) {
          setGithubUrl(submission.githubUrl || '');
          setLiveUrl(submission.liveUrl || '');
          setNote(submission.note || '');
        }
        if (nextTask?.pdf?.id) setPdfUrl(await getPraxisFileUrl(nextTask.pdf.id));
      })
      .catch(() => setError('Could not load this task.'));
    return () => {
      active = false;
    };
  }, [taskId, session?.uid]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await submitTask({ session, task, pdfFile, githubUrl, liveUrl, photoFiles: photos, note });
      navigate(`/submissions/confirmation?taskId=${task.id}`);
    } catch (err) {
      setError(err?.message || 'Could not submit this task.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <StudioShell title={task?.title || 'Task'} eyebrow="Intern studio">
      <Link to="/tasks" className="font-label text-label-md text-on-surface-variant hover:text-primary w-fit">
        My tasks
      </Link>
      {error ? <p role="alert" className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}
      {task ? (
        <>
          <section className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-md text-primary">Your task</p>
            <h1 className="font-headline text-headline-lg text-on-surface">{task.title}</h1>
            <p className="font-body text-body-lg text-on-surface-variant">{task.description || 'Read the attached PDF and submit your work.'}</p>
            <p className="font-body text-body-md text-on-surface-variant">
              Timeline started {formatDay(task.startAt)} · Due {formatDay(task.dueAt)}
            </p>
            {existing ? (
              <div className="flex flex-col gap-gutter-xs">
                <StatusChip status={submissionStatus(existing)} />
                {existing.mentorMessage ? (
                  <p className="font-body text-body-md text-on-surface">{existing.mentorMessage}</p>
                ) : (
                  <p className="font-body text-body-md text-on-surface-variant">Your submission is with your mentor.</p>
                )}
              </div>
            ) : null}
          </section>

          <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">Attached PDF</h2>
            <p className="font-body text-body-md text-on-surface-variant">{task.pdf?.name || 'Task PDF'}</p>
            {pdfUrl ? (
              <>
                <iframe title={task.pdf?.name || 'Task PDF'} src={pdfUrl} className="w-full h-[480px] rounded-md bg-surface-container-low" />
                <a href={pdfUrl} download={task.pdf?.name || 'task.pdf'} className="font-label text-label-md text-primary w-fit">
                  Download PDF
                </a>
              </>
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">Loading PDF…</p>
            )}
          </article>

          <form onSubmit={onSubmit} className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-on-surface">{existing ? 'Update submission' : 'Submit your work'}</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Submit a PDF, GitHub link, live hosted link, photos, or screenshots. Any one of these is enough.
            </p>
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
            <PraxisButton type="submit" disabled={saving} className="self-start">
              {saving ? 'Submitting…' : existing ? 'Update submission' : 'Submit task'}
            </PraxisButton>
          </form>
        </>
      ) : (
        <p className="font-body text-body-md text-on-surface-variant">Loading task…</p>
      )}
    </StudioShell>
  );
}
