import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadSession, startAuthListener, subscribeSession } from '../lib/auth';

const AuthContext = createContext({
  ready: false,
  session: null,
});

export function AuthProvider({ children }) {
  const isTest = process.env.NODE_ENV === 'test';
  const [ready, setReady] = useState(isTest);
  const [session, setSession] = useState(() => (isTest ? null : loadSession()));

  useEffect(() => {
    const unsubscribeSession = subscribeSession(setSession);
    const unsubscribeAuth = startAuthListener(() => setReady(true));
    return () => {
      unsubscribeSession();
      unsubscribeAuth();
    };
  }, []);

  const value = useMemo(() => ({ ready, session }), [ready, session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
