import { useState } from 'react';
import { useAuth } from './AuthProvider';
import CustomSelect from './CustomSelect';
import PraxisButton from './PraxisButton';
import StatusChip from './StatusChip';
import { REVIEW_OPTIONS, replyToSubmission, submissionStatus } from '../lib/tasks';

const MESSAGE_OPTIONS = REVIEW_OPTIONS.map((option) => ({ value: option.id, label: option.label }));

export default function SubmissionReply({ submission, onSent, compact = false }) {
  const { session } = useAuth();
  const [optionId, setOptionId] = useState(submission?.mentorReplyId || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState('');

  const send = async () => {
    setSaving(true);
    setError('');
    setSent('');
    try {
      const next = await replyToSubmission({ session, submission, optionId });
      setSent('Update sent to the intern.');
      onSent?.(next);
    } catch (err) {
      setError(err?.message || 'Could not send this update.');
    } finally {
      setSaving(false);
    }
  };

  const controls = (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <CustomSelect
        value={optionId}
        onChange={setOptionId}
        options={MESSAGE_OPTIONS}
        placeholder="Choose a message"
        label="Message for the intern"
        variant="sm"
        className={compact ? 'w-[280px]' : 'w-full sm:w-[300px]'}
      />
      <PraxisButton size="sm" onClick={send} disabled={saving || !optionId} className="shrink-0">
        {saving ? 'Sending…' : 'Send'}
      </PraxisButton>
    </div>
  );

  const notes = (
    <div className="min-w-0 flex-1 flex flex-col gap-1">
      {submission?.mentorMessage ? (
        <p className="font-body text-label-sm text-on-surface-variant">Last message: {submission.mentorMessage}</p>
      ) : null}
      {sent ? <p className="font-body text-label-sm text-primary">{sent}</p> : null}
      {error ? <p className="font-body text-label-sm text-error">{error}</p> : null}
    </div>
  );

  if (compact) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
        {notes}
        <div className="sm:ml-auto">{controls}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-sm rounded-lg bg-surface-container-low/70 p-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <p className="font-label text-label-md text-on-surface">Tell the intern</p>
        <StatusChip status={submissionStatus(submission)} />
      </div>
      {controls}
      {notes}
    </div>
  );
}
