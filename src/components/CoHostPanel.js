import { useEffect, useMemo, useState } from 'react';
import CustomSelect from './CustomSelect';
import PersonAvatar from './PersonAvatar';
import PraxisButton from './PraxisButton';
import {
  ensureMentorCohort,
  inviteCohost,
  listCohortInvites,
  listInviteCandidates,
  loadCohostProfiles,
  normalizeEmail,
} from '../lib/cohosts';

export default function CoHostPanel({ session }) {
  const [cohort, setCohort] = useState(null);
  const [cohosts, setCohosts] = useState([]);
  const [invites, setInvites] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [mentorId, setMentorId] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const refresh = async () => {
    if (!session?.uid) return;
    setLoading(true);
    try {
      const nextCohort = await ensureMentorCohort(session);
      const [nextCohosts, nextInvites, nextCandidates] = await Promise.all([
        loadCohostProfiles(nextCohort),
        listCohortInvites(session.uid),
        listInviteCandidates(session, nextCohort),
      ]);
      setCohort(nextCohort);
      setCohosts(nextCohosts);
      setInvites(nextInvites.filter((item) => item.status === 'pending'));
      setCandidates(nextCandidates);
      setError('');
    } catch {
      setError('Could not load co-hosts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.uid]);

  const mentorOptions = useMemo(
    () => [
      { value: '', label: 'Choose a mentor' },
      ...candidates.map((mentor) => ({
        value: mentor.uid,
        label: `${mentor.displayName || 'Mentor'} · ${mentor.email || 'No email'}`,
      })),
    ],
    [candidates]
  );

  const sendInvite = async (inviteEmail) => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const result = await inviteCohost({ session, cohort, email: inviteEmail });
      setMentorId('');
      setEmail('');
      setNotice(
        `Invitation saved for ${result.email}. Subject: ${result.mail.subject}. They will see the co-host dialog when they sign in with this email.`
      );
      await refresh();
    } catch (inviteError) {
      setError(inviteError.message || 'Could not send this invitation.');
    } finally {
      setSaving(false);
    }
  };

  const addFromList = async () => {
    const mentor = candidates.find((item) => item.uid === mentorId);
    if (!mentor?.email) {
      setError('Choose a mentor from the list.');
      return;
    }
    await sendInvite(mentor.email);
  };

  const addFromEmail = async (event) => {
    event.preventDefault();
    await sendInvite(email);
  };

  return (
    <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-title-lg text-on-surface">Co-hosts</h2>
        <p className="font-body text-body-md text-on-surface-variant">
          {loading
            ? 'Loading co-hosts…'
            : `Add a co-host for ${cohort?.name || 'this cohort'} from the mentor list, or invite someone by email.`}
        </p>
      </div>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}
      {notice ? <p className="rounded bg-secondary-container/50 px-gutter-md py-3 text-on-surface">{notice}</p> : null}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <label className="font-label text-label-md text-on-surface" htmlFor="cohost-mentor">
            Add from mentor list
          </label>
          <CustomSelect
            id="cohost-mentor"
            value={mentorId}
            onChange={setMentorId}
            options={mentorOptions}
            placeholder="Choose a mentor"
            label="Choose a mentor"
          />
          <PraxisButton type="button" onClick={addFromList} disabled={loading || saving || !cohort || !mentorId}>
            Add co-host
          </PraxisButton>
        </div>

        <form className="flex flex-col gap-gutter-sm" onSubmit={addFromEmail}>
          <label className="font-label text-label-md text-on-surface" htmlFor="cohost-email">
            Invite by email
          </label>
          <input
            id="cohost-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            className="w-full h-11 px-gutter-md rounded-md bg-surface-container-low/80 border border-outline-variant/40 font-body text-body-md text-on-surface"
          />
          <PraxisButton type="submit" variant="secondary" disabled={loading || saving || !cohort || !normalizeEmail(email)}>
            Send invitation
          </PraxisButton>
        </form>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-on-surface">Current co-hosts</h3>
        {cohosts.length ? (
          cohosts.map((person) => (
            <div key={person.uid} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3 flex items-center gap-gutter-md">
              <PersonAvatar name={person.displayName} email={person.email} photoURL={person.photoURL} size="w-11 h-11" />
              <span className="min-w-0">
                <span className="block font-title text-title-md text-on-surface truncate">{person.displayName || 'Co-host'}</span>
                <span className="block font-body text-label-md text-on-surface-variant truncate">{person.email || 'No email'}</span>
              </span>
            </div>
          ))
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">{loading ? 'Loading…' : 'No co-hosts yet.'}</p>
        )}
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-on-surface">Pending invitations</h3>
        {invites.length ? (
          invites.map((invite) => (
            <div key={invite.id} className="rounded-md bg-surface-container-low/70 px-gutter-md py-3">
              <p className="font-title text-title-md text-on-surface">{invite.inviteeName || invite.email}</p>
              <p className="font-body text-label-md text-on-surface-variant">
                {invite.email} · {invite.cohortName}
              </p>
            </div>
          ))
        ) : (
          <p className="font-body text-body-md text-on-surface-variant">{loading ? 'Loading…' : 'No pending invitations.'}</p>
        )}
      </div>
    </section>
  );
}
