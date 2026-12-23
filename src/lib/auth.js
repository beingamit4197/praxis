import {
  GoogleAuthProvider,
  getRedirectResult,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

const STORAGE_KEY = 'praxis.session';
const VALID_ROLES = new Set(['intern', 'mentor']);
export const MENTOR_PASSCODE = '123456';

let currentSession = null;
const listeners = new Set();

export function fallbackDisplayName(email) {
  const local = (email || '').split('@')[0] || 'Praxis user';
  return local
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function firstNameFromSession(session) {
  const name = (session?.displayName || fallbackDisplayName(session?.email) || 'there').trim();
  return name.split(/\s+/)[0] || 'there';
}

export function initialsFromSession(session) {
  const source = (session?.displayName || fallbackDisplayName(session?.email) || 'P').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

export function roleLabel(role) {
  return role === 'mentor' ? 'Mentor' : 'Intern';
}

export function needsOnboarding(session) {
  return Boolean(session) && (!VALID_ROLES.has(session.role) || !session.onboardingComplete);
}

function persistSession(session) {
  currentSession = session;
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures in private browsing.
  }
  listeners.forEach((listener) => listener(session));
}

function identityFromUser(user) {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || fallbackDisplayName(user.email),
    photoURL: user.photoURL || '',
    role: null,
    onboardingComplete: false,
  };
}

async function readStoredProfile(uid) {
  if (!uid) return null;
  try {
    const snapshot = await getDoc(doc(db, 'users', uid));
    return snapshot.exists() ? snapshot.data() : null;
  } catch (error) {
    console.warn('Could not load Praxis profile', error);
    return null;
  }
}

async function hydrateSession(user) {
  const session = identityFromUser(user);
  if (!session) return null;

  const stored = await readStoredProfile(session.uid);
  if (stored) {
    session.displayName = stored.displayName || session.displayName;
    session.photoURL = stored.photoURL || session.photoURL;
    if (VALID_ROLES.has(stored.role)) session.role = stored.role;
    session.onboardingComplete = Boolean(stored.onboardingComplete && VALID_ROLES.has(session.role));
    session.coHostHostIds = Array.isArray(stored.coHostHostIds) ? stored.coHostHostIds : [];
    session.coHostCohortIds = Array.isArray(stored.coHostCohortIds) ? stored.coHostCohortIds : [];
  }

  await syncUserProfile(session);
  return session;
}

async function syncUserProfile(session) {
  if (!session?.uid) return;
  try {
    await setDoc(
      doc(db, 'users', session.uid),
      {
        email: session.email,
        displayName: session.displayName || '',
        photoURL: session.photoURL || '',
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.warn('Could not sync Praxis profile', error);
  }
}

export async function saveInternProfile(session, values) {
  if (!session?.uid) throw new Error('Sign in again to save your profile.');
  const displayName = values.displayName?.trim();
  if (!displayName) throw new Error('Add your name.');

  const profile = {
    displayName,
    github: values.github?.trim() || '',
    bio: values.bio?.trim() || '',
    timezone: values.timezone || 'Pacific Time (UTC-08:00)',
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, 'users', session.uid), profile, { merge: true });
  persistSession({ ...session, displayName });
  return profile;
}

export function applySession(patch) {
  const current = loadSession();
  if (!current) return null;
  const next = { ...current, ...patch };
  persistSession(next);
  return next;
}

export function loadSession() {
  if (currentSession) return currentSession;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function subscribeSession(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function startAuthListener(onReady) {
  if (process.env.NODE_ENV === 'test') {
    persistSession(null);
    onReady?.();
    return () => {};
  }

  getRedirectResult(auth).catch((error) => {
    console.warn('Google redirect sign-in did not complete', error);
  });

  let settled = false;
  return onAuthStateChanged(auth, async (user) => {
    const session = await hydrateSession(user);
    persistSession(session);
    if (!settled) {
      settled = true;
      onReady?.();
    }
  });
}

export async function signIn(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const session = await hydrateSession(credential.user);
  persistSession(session);
  return session;
}

export async function signInWithGoogle() {
  try {
    const credential = await signInWithPopup(auth, googleProvider);
    const session = await hydrateSession(credential.user);
    persistSession(session);
    return session;
  } catch (error) {
    if (error?.code === 'auth/popup-blocked') {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    throw error;
  }
}

export async function completeOnboarding(role, passcode = '') {
  if (!VALID_ROLES.has(role)) {
    throw new Error('Choose intern or mentor to continue.');
  }
  if (role === 'mentor' && String(passcode).trim() !== MENTOR_PASSCODE) {
    throw new Error('Enter the mentor passcode to continue.');
  }

  const user = auth.currentUser;
  if (!user) {
    throw new Error('Sign in again to finish onboarding.');
  }

  const current = loadSession() || identityFromUser(user);
  const session = {
    ...current,
    uid: user.uid,
    email: user.email || current.email || '',
    displayName: current.displayName || user.displayName || fallbackDisplayName(user.email),
    photoURL: current.photoURL || user.photoURL || '',
    role,
    onboardingComplete: true,
  };

  try {
    await setDoc(
      doc(db, 'users', user.uid),
      {
        email: session.email,
        displayName: session.displayName,
        photoURL: session.photoURL,
        role: session.role,
        onboardingComplete: true,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.warn('Could not save Praxis onboarding', error);
    throw new Error('Could not save your role. Try again.');
  }

  persistSession(session);
  return session;
}

export async function sendPasswordReset(email) {
  await sendPasswordResetEmail(auth, email);
}

export async function clearSession() {
  if (process.env.NODE_ENV !== 'test') {
    await signOut(auth);
  }
  persistSession(null);
}

export function homePathForRole(role) {
  return role === 'mentor' ? '/mentor' : '/dashboard';
}

export function homePathForSession(session) {
  if (!session) return '/sign-in';
  if (needsOnboarding(session)) return '/welcome';
  return homePathForRole(session.role);
}

export function workspacePathForSession(session) {
  if (!session || needsOnboarding(session)) return homePathForSession(session);
  return homePathForRole(session.role);
}

export function authErrorMessage(error) {
  const code = error?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Email or password is incorrect.';
  }
  if (code === 'auth/invalid-email') return 'Enter a valid email address.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Try again in a few minutes.';
  if (code === 'auth/network-request-failed') return 'Network error. Check your connection and try again.';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return '';
  if (code === 'auth/popup-blocked') return 'Allow pop-ups to continue with Google.';
  if (code === 'auth/account-exists-with-different-credential') {
    return 'This email already uses password sign-in. Use your Praxis password instead.';
  }
  if (code === 'auth/operation-not-allowed') return 'Google sign-in is not enabled for this project yet.';
  if (code === 'auth/unauthorized-domain') return 'This domain is not authorized for Google sign-in.';
  return error?.message || 'Could not complete that request.';
}
