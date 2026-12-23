import { useSearchParams } from 'react-router-dom';
import StudioShell from '../components/StudioShell';
import PraxisButton from '../components/PraxisButton';

export default function SubmissionConfirmation() {
  const [params] = useSearchParams();
  const taskId = params.get('taskId');

  return (
    <StudioShell title="Submitted" eyebrow="Intern studio">
      <article className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
        <h1 className="font-headline text-headline-lg text-on-surface">Task submitted</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Your mentor has been notified. You can reopen the task if you need to update the PDF, links, or screenshots.
        </p>
        <div className="flex flex-wrap gap-gutter-md">
          <PraxisButton to="/tasks">Back to my tasks</PraxisButton>
          {taskId ? (
            <PraxisButton to={`/tasks/${taskId}`} variant="secondary">
              Open task
            </PraxisButton>
          ) : null}
        </div>
      </article>
    </StudioShell>
  );
}
