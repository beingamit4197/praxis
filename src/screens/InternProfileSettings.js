import { useEffect, useState } from 'react';
import CustomSelect from '../components/CustomSelect';
import PraxisButton from '../components/PraxisButton';
import PersonAvatar from '../components/PersonAvatar';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';
import { saveInternProfile } from '../lib/auth';
import { getInternUser } from '../lib/tasks';

const TIMEZONES = [
  'Pacific Time (UTC-08:00)',
  'Eastern Time (UTC-05:00)',
  'India Standard Time (UTC+05:30)',
  'Central European (UTC+01:00)',
];

export default function InternProfileSettings() {
  const { session } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    displayName: '',
    github: '',
    bio: '',
    timezone: TIMEZONES[0],
  });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!session?.uid) return;
    getInternUser(session.uid)
      .then((next) => {
        setProfile(next);
        setForm({
          displayName: next?.displayName || session.displayName || '',
          github: next?.github || '',
          bio: next?.bio || '',
          timezone: next?.timezone || TIMEZONES[0],
        });
      })
      .catch(() => setError('Could not load your profile.'));
  }, [session?.uid, session?.displayName]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const onSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setStatus('');
    try {
      const saved = await saveInternProfile(session, form);
      setProfile((current) => ({ ...current, ...saved }));
      setStatus('Profile saved.');
    } catch (err) {
      setError(err?.message || 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <StudioShell title="Profile" eyebrow="Intern studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Profile</h1>
        <p className="font-body text-body-lg text-on-surface-variant">Your studio details, saved to your Praxis account.</p>
      </section>

      {error ? <p className="rounded bg-error-container px-gutter-md py-3 text-on-error-container">{error}</p> : null}

      <section className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex items-center gap-gutter-lg">
        <PersonAvatar
          name={form.displayName || session?.displayName}
          email={session?.email}
          photoURL={profile?.photoURL || session?.photoURL}
          size="w-16 h-16"
          textClass="font-headline text-title-lg"
        />
        <div className="min-w-0">
          <h2 className="font-headline text-headline-md text-on-surface truncate">{form.displayName || session?.displayName}</h2>
          <p className="font-body text-body-md text-on-surface-variant truncate">{session?.email}</p>
          <p className="font-label text-label-md text-primary mt-1">Intern</p>
        </div>
      </section>

      <form onSubmit={onSave} className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Full name</span>
          <input
            value={form.displayName}
            onChange={(event) => update('displayName', event.target.value)}
            className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Email</span>
          <input
            value={session?.email || ''}
            readOnly
            className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface-variant"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">GitHub handle</span>
          <input
            value={form.github}
            onChange={(event) => update('github', event.target.value)}
            placeholder="@your-handle"
            className="w-full px-gutter-md py-3 rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface"
          />
        </label>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Time zone</span>
          <CustomSelect value={form.timezone} onChange={(value) => update('timezone', value)} label="Time zone" options={TIMEZONES} />
        </div>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">Short bio</span>
          <textarea
            rows="3"
            value={form.bio}
            onChange={(event) => update('bio', event.target.value)}
            className="w-full p-gutter-md rounded bg-surface-container-low/70 border border-outline-variant/50 text-body-md text-on-surface"
          />
        </label>
        <div className="flex items-center gap-gutter-md">
          <PraxisButton type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save profile'}
          </PraxisButton>
          {status ? <span className="font-label text-label-md text-primary">{status}</span> : null}
        </div>
      </form>
    </StudioShell>
  );
}
