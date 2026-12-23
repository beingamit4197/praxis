import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthProvider';
import GlassMark from '../components/GlassMark';
import PraxisButton from '../components/PraxisButton';
import PraxisLogo from '../components/PraxisLogo';
import {
  clearSession,
  completeOnboarding,
  firstNameFromSession,
  initialsFromSession,
} from '../lib/auth';

const ROLE_CARDS = [
  {
    id: 'intern',
    title: 'Learner / intern',
    icon: 'school',
    copy: 'Work through assignments, submit practice, and read mentor feedback in your intern studio.',
  },
  {
    id: 'mentor',
    title: 'Mentor',
    icon: 'supervisor_account',
    copy: 'Review intern work, guide cohorts, and keep assignments moving from your mentor studio.',
  },
];

export default function Welcome() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const [role, setRole] = useState(session?.role === 'mentor' ? 'mentor' : 'intern');
  const [step, setStep] = useState('role');
  const [passcode, setPasscode] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const firstName = useMemo(() => firstNameFromSession(session), [session]);

  const finishOnboarding = async (nextPasscode = '') => {
    setSaving(true);
    setError('');
    try {
      const next = await completeOnboarding(role, nextPasscode);
      navigate(next.role === 'mentor' ? '/mentor' : '/onboarding', { replace: true });
    } catch (err) {
      setError(err?.message || 'Could not save your role. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const onContinue = async () => {
    if (role === 'mentor' && step === 'role') {
      setError('');
      setPasscode('');
      setStep('passcode');
      return;
    }
    await finishOnboarding(role === 'mentor' ? passcode : '');
  };

  const onSignOut = async () => {
    await clearSession();
    navigate('/sign-in', { replace: true });
  };

  return (
    <main className="min-h-dvh w-full relative overflow-x-hidden bg-surface px-gutter-lg py-gutter-xl lg:px-gutter-xl flex items-center justify-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>

      <article className="relative z-10 w-full max-w-[760px] rounded-lg bg-surface-container-lowest/85 backdrop-blur-xl p-gutter-xl lg:p-section shadow-[0_20px_50px_-12px_rgba(6,125,104,0.12)] flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-2 rounded-full bg-surface-container-low">
            <PraxisLogo size={22} decorative />
            <span className="font-headline text-title-md text-on-surface tracking-tight">Praxis</span>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="w-14 h-14 rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 font-headline text-title-lg">
              {session?.photoURL ? (
                <img src={session.photoURL} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              ) : (
                initialsFromSession(session)
              )}
            </span>
            <div className="min-w-0">
              <h1 className="font-headline text-headline-lg text-on-surface text-balance">
                {step === 'passcode' ? 'Mentor passcode' : `Welcome, ${firstName}`}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant truncate">{session?.email}</p>
            </div>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {step === 'passcode'
              ? 'Enter the 6-digit mentor passcode to open the mentor workspace.'
              : 'Choose how you will use Praxis. We will save this role to your account and open the matching workspace.'}
          </p>
        </header>

        {step === 'role' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md" role="radiogroup" aria-label="Praxis role">
            {ROLE_CARDS.map((card) => {
              const selected = role === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setRole(card.id)}
                  className={`text-left rounded-lg p-gutter-lg border transition-colors duration-state-change ease-state-change ${
                    selected
                      ? 'border-primary bg-secondary-container/40 shadow-sm'
                      : 'border-outline-variant/60 bg-surface-container-lowest hover:bg-surface-container-low'
                  }`}
                >
                  <GlassMark icon={card.icon} label={card.title} size={56} plate="tilt" intro />
                  <h2 className="mt-gutter-sm font-headline text-title-lg text-on-surface">{card.title}</h2>
                  <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant text-pretty">{card.copy}</p>
                </button>
              );
            })}
          </div>
        ) : (
          <label className="flex flex-col gap-gutter-xs w-full max-w-sm">
            <span className="font-label text-label-md text-on-surface">Passcode</span>
            <input
              id="mentor-passcode"
              name="mentor-passcode"
              type="password"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={passcode}
              onChange={(event) => setPasscode(event.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Enter 6-digit passcode"
              className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>
        )}

        {error ? (
          <p role="alert" className="rounded bg-error-container px-gutter-md py-3 font-body text-body-md text-on-error-container">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
          <button
            type="button"
            onClick={step === 'passcode' ? () => { setStep('role'); setError(''); setPasscode(''); } : onSignOut}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface"
          >
            {step === 'passcode' ? 'Back' : 'Sign out'}
          </button>
          <PraxisButton
            onClick={onContinue}
            disabled={saving || (step === 'passcode' && passcode.length !== 6)}
          >
            {saving ? 'Saving role…' : step === 'passcode' ? 'Confirm passcode' : 'Continue to workspace'}
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_forward
            </span>
          </PraxisButton>
        </div>
      </article>
    </main>
  );
}
