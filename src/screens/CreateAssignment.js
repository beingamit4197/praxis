import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomSelect from '../components/CustomSelect';
import GlassMark from '../components/GlassMark';
import { FilterPills } from '../components/ListFilters';
import PraxisButton from '../components/PraxisButton';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';
import { createTask, listInternUsers } from '../lib/tasks';
import { formatFileSize } from '../lib/files';

const STEPS = ['Basics', 'Content', 'Schedule', 'Assign to'];

function todayPlus(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export default function CreateAssignment() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const [step, setStep] = useState(0);
  const [interns, setInterns] = useState([]);
  const [pdfFile, setPdfFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'General',
    difficulty: 'Intermediate',
    marks: 100,
    startAt: todayPlus(0),
    dueAt: todayPlus(7),
    assignedInternIds: [],
  });

  useEffect(() => {
    listInternUsers()
      .then(setInterns)
      .catch(() => setError('Could not load interns. Ask them to sign in and choose the intern role first.'));
  }, []);

  const selectedInterns = useMemo(
    () => interns.filter((intern) => form.assignedInternIds.includes(intern.uid)),
    [interns, form.assignedInternIds]
  );

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const toggleIntern = (uid) => {
    setForm((current) => ({
      ...current,
      assignedInternIds: current.assignedInternIds.includes(uid)
        ? current.assignedInternIds.filter((id) => id !== uid)
        : [...current.assignedInternIds, uid],
    }));
  };

  const onPdf = (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Upload a PDF file for this task.');
      return;
    }
    setError('');
    setPdfFile(file);
  };

  const validateStep = () => {
    if (step === 0 && !form.title.trim()) return 'Add a task title.';
    if (step === 1 && !pdfFile) return 'Upload the task PDF.';
    if (step === 2 && (!form.startAt || !form.dueAt)) return 'Set the start and due dates.';
    if (step === 3 && !form.assignedInternIds.length) return 'Assign this task to at least one intern.';
    return '';
  };

  const onNext = () => {
    const message = validateStep();
    if (message) {
      setError(message);
      return;
    }
    setError('');
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const onPublish = async () => {
    const message = validateStep() || (!form.title.trim() ? 'Add a task title.' : '') || (!pdfFile ? 'Upload the task PDF.' : '');
    if (message) {
      setError(message);
      return;
    }
    setSaving(true);
    setError('');
    try {
      const taskId = await createTask({
        session,
        pdfFile,
        values: {
          ...form,
          assignedInterns: selectedInterns.map((intern) => ({
            uid: intern.uid,
            email: intern.email || '',
            displayName: intern.displayName || intern.email || 'Intern',
          })),
        },
      });
      navigate(`/mentor/assignments/${taskId}`);
    } catch (err) {
      setError(err?.message || 'Could not save this task.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <StudioShell title="Create task" eyebrow="Mentor studio">
      <div className="praxis-list-stage relative min-h-full shrink-0">
      <div className="praxis-list-stage-content praxis-list-stage-content--fit flex flex-col gap-gutter-xl">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Create task</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Add the brief, upload the PDF, set the schedule, and assign the intern. Publishing saves the task and starts the intern timeline.
        </p>
      </section>

      <FilterPills
        label="Task creation steps"
        value={String(step)}
        onChange={(next) => setStep(Number(next))}
        options={STEPS.map((label, index) => [String(index), `${index + 1} ${label}`])}
      />

      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-xl">
        {step === 0 ? (
          <div className="flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">1. Basics</h2>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Task title</span>
              <input value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. Build a responsive pricing page" className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Category</span>
                <input value={form.category} onChange={(event) => update('category', event.target.value)} className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Difficulty</span>
                <CustomSelect
                  value={form.difficulty}
                  onChange={(value) => update('difficulty', value)}
                  label="Difficulty"
                  options={['Foundational', 'Intermediate', 'Advanced']}
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Marks</span>
                <input type="number" min="1" value={form.marks} onChange={(event) => update('marks', event.target.value)} className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
              </label>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">2. Content</h2>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Task brief</span>
              <textarea rows="5" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="What should the intern complete?" className="w-full p-gutter-md rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
            </label>
            <label className="rounded-lg border-2 border-dashed border-outline-variant bg-surface-container-low/50 p-gutter-xl text-center flex flex-col items-center gap-gutter-sm cursor-pointer">
              <GlassMark icon="upload_file" label="Upload task PDF" size={52} plate="tilt" />
              <span className="font-title text-title-md text-on-surface">{pdfFile ? pdfFile.name : 'Upload task PDF'}</span>
              <span className="font-body text-label-md text-on-surface-variant">
                {pdfFile ? formatFileSize(pdfFile.size) : 'PDF only · maximum 10 MB'}
              </span>
              <input type="file" accept="application/pdf" className="hidden" onChange={(event) => onPdf(event.target.files?.[0])} />
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">3. Schedule</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Start date</span>
                <input type="date" value={form.startAt} onChange={(event) => update('startAt', event.target.value)} className="px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Due date</span>
                <input type="date" value={form.dueAt} onChange={(event) => update('dueAt', event.target.value)} className="px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md" />
              </label>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">4. Assign to</h2>
            {interns.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {interns.map((intern) => (
                  <label key={intern.uid} className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center gap-gutter-sm">
                    <input type="checkbox" checked={form.assignedInternIds.includes(intern.uid)} onChange={() => toggleIntern(intern.uid)} className="rounded-sm border-outline-variant text-primary" />
                    <span className="min-w-0">
                      <span className="block font-title text-title-md text-on-surface truncate">{intern.displayName || intern.email}</span>
                      <span className="block font-body text-label-md text-on-surface-variant truncate">{intern.email}</span>
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">No interns yet. An intern needs to sign in and choose the intern role first.</p>
            )}
          </div>
        ) : null}

        {error ? <p role="alert" className="rounded bg-error-container px-gutter-md py-3 font-body text-body-md text-on-error-container">{error}</p> : null}

        <footer className="pt-gutter-md flex items-center justify-between border-t border-surface-container-low">
          <PraxisButton variant="secondary" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}>
            Previous
          </PraxisButton>
          {step < STEPS.length - 1 ? (
            <PraxisButton onClick={onNext}>Continue to {STEPS[step + 1]}</PraxisButton>
          ) : (
            <PraxisButton disabled={saving} onClick={onPublish}>
              {saving ? 'Publishing…' : 'Publish task'}
            </PraxisButton>
          )}
        </footer>
      </article>
      </div>
        <div className="praxis-corner-art-clip" aria-hidden="true">
          <img
            src="/images/typewriter-bro.svg"
            alt=""
            className="praxis-corner-art praxis-corner-art--typewriter"
          />
        </div>
      </div>
    </StudioShell>
  );
}
