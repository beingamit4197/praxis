import { submissionStatusLabel } from '../lib/tasks';

const TONES = {
  pending: 'bg-surface-container-high text-on-surface-variant',
  submitted: 'bg-secondary-container/70 text-on-secondary-container',
  received: 'bg-mint-teal/20 text-primary',
  revision: 'bg-error-container text-on-error-container',
  complete: 'bg-primary text-on-primary',
};

export default function StatusChip({ status }) {
  const key = status || 'submitted';
  return (
    <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 font-label text-label-sm ${TONES[key] || TONES.submitted}`}>
      {submissionStatusLabel(key)}
    </span>
  );
}
