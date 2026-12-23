import { Navigate, useLocation } from 'react-router-dom';
import { needsOnboarding, workspacePathForSession } from '../lib/auth';
import { useAuth } from './AuthProvider';

export default function RequireAuth({ children, role, allowOnboarding = false }) {
  const location = useLocation();
  const { ready, session } = useAuth();

  if (!ready) return null;

  if (!session) {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  }

  if (needsOnboarding(session)) {
    if (!allowOnboarding) return <Navigate to="/welcome" replace />;
    return children;
  }

  if (allowOnboarding) {
    return <Navigate to={workspacePathForSession(session)} replace />;
  }

  if (role && session.role !== role) {
    return <Navigate to={workspacePathForSession(session)} replace />;
  }

  return children;
}
