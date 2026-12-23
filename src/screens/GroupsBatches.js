import { Link } from 'react-router-dom';
import CoHostPanel from '../components/CoHostPanel';
import StudioShell from '../components/StudioShell';
import { useAuth } from '../components/AuthProvider';

export default function GroupsBatches() {
  const { session } = useAuth();

  return (
    <StudioShell title="Groups & batches" eyebrow="Mentor studio">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-on-surface">Groups & batches</h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          Manage the active cohort and invite a co-host to share the mentor studio.
        </p>
        <Link to="/mentor/interns" className="font-label text-label-md text-primary w-fit">
          View interns
        </Link>
      </section>
      <CoHostPanel session={session} />
    </StudioShell>
  );
}
