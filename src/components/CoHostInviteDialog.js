import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PraxisButton from './PraxisButton';
import { useAuth } from './AuthProvider';
import { listPendingInvitesForEmail, respondToCohostInvite } from '../lib/cohosts';

export default function CoHostInviteDialog() {
  const navigate = useNavigate();
  const { ready, session } = useAuth();
  const [invite, setInvite] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ready || !session?.email) {
      setInvite(null);
      return undefined;
    }

    let active = true;
    const load = () => {
      listPendingInvitesForEmail(session.email)
        .then((items) => {
          if (active) setInvite(items[0] || null);
        })
        .catch(() => {
          if (active) setInvite(null);
        });
    };

    load();
    const timer = window.setInterval(load, 20000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [ready, session?.email, session?.uid]);

  if (!invite) return null;

  const hostName = invite.hostName || invite.hostEmail || 'A Praxis mentor';
  const cohortName = invite.cohortName || 'this cohort';

  const respond = async (accept) => {
    setSaving(true);
    setError('');
    try {
      await respondToCohostInvite({ session, invite, accept });
      setInvite(null);
      if (accept) navigate('/mentor', { replace: true });
    } catch (respondError) {
      setError(respondError.message || 'Could not update this invitation.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="praxis-invite-overlay" role="presentation">
      <div className="praxis-invite-dialog" role="dialog" aria-modal="true" aria-labelledby="cohost-invite-title">
        <p className="font-label text-label-md text-primary">Co-host invitation</p>
        <h2 id="cohost-invite-title" className="font-headline text-headline-md text-on-surface mt-2">
          {hostName} added you as a co-host
        </h2>
        <p className="font-body text-body-md text-on-surface-variant mt-3">
          {hostName} invited you to co-host {cohortName}. Accept to open that mentor studio, or decline to keep your current access.
        </p>
        {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container mt-4">{error}</p> : null}
        <div className="flex flex-col sm:flex-row gap-gutter-sm mt-6">
          <PraxisButton type="button" onClick={() => respond(true)} disabled={saving}>
            Accept invitation
          </PraxisButton>
          <PraxisButton type="button" variant="secondary" onClick={() => respond(false)} disabled={saving}>
            Decline
          </PraxisButton>
        </div>
      </div>
    </div>
  );
}
