import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { applySession } from './auth';
import { db } from './firebase';
import { listMentorUsers } from './tasks';

export const DEFAULT_COHORT_NAME = 'Cohort 04';

export function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
}

export function signInUrl() {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/sign-in`;
  }
  return 'https://praxis-learn.web.app/sign-in';
}

export function buildCohostInviteEmail({ inviterName, inviterEmail, inviteeEmail, cohortName, url = signInUrl() }) {
  const hostName = inviterName || 'A Praxis mentor';
  const hostEmail = inviterEmail || 'a Praxis mentor';
  const groupName = cohortName || DEFAULT_COHORT_NAME;
  const recipient = normalizeEmail(inviteeEmail);
  const subject = `${hostName} invited you to co-host ${groupName} on Praxis`;
  const text = [
    'Hello,',
    '',
    `${hostName} (${hostEmail}) has invited you to join Praxis as a co-host for ${groupName}.`,
    '',
    'As a co-host, you can review intern work, follow assignments, and help guide this group in the mentor studio.',
    '',
    'To respond to this invitation:',
    `1. Sign in to Praxis with this email address: ${recipient}`,
    '2. Review the invitation and choose Accept or Decline.',
    '',
    `Sign in: ${url}`,
    '',
    'If you were not expecting this invitation, you can ignore this email.',
    '',
    'Praxis Learning Portal',
  ].join('\n');
  const html = `
    <div style="font-family: Arial, sans-serif; color: #181D1B; line-height: 1.5;">
      <p>Hello,</p>
      <p><strong>${escapeHtml(hostName)}</strong> (${escapeHtml(hostEmail)}) has invited you to join Praxis as a co-host for <strong>${escapeHtml(groupName)}</strong>.</p>
      <p>As a co-host, you can review intern work, follow assignments, and help guide this group in the mentor studio.</p>
      <p>To respond to this invitation:</p>
      <ol>
        <li>Sign in to Praxis with this email address: ${escapeHtml(recipient)}</li>
        <li>Review the invitation and choose Accept or Decline.</li>
      </ol>
      <p><a href="${escapeHtml(url)}" style="color: #067D68;">Sign in to Praxis</a></p>
      <p>If you were not expecting this invitation, you can ignore this email.</p>
      <p>Praxis Learning Portal</p>
    </div>
  `.trim();

  return { subject, text, html };
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cohortFromDoc(snapshot) {
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function ensureMentorCohort(session) {
  if (!session?.uid) throw new Error('Sign in again to manage this cohort.');
  const ref = doc(db, 'cohorts', session.uid);
  const snapshot = await getDoc(ref);
  if (snapshot.exists()) return cohortFromDoc(snapshot);

  const cohort = {
    name: DEFAULT_COHORT_NAME,
    hostId: session.uid,
    hostName: session.displayName || '',
    hostEmail: normalizeEmail(session.email),
    coHostIds: [],
    pendingInviteEmails: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, cohort);
  return { id: session.uid, ...cohort, createdAt: null, updatedAt: null };
}

export async function listStudioCohorts(session) {
  if (!session?.uid) return [];
  const own = await ensureMentorCohort(session);
  const hosted = await getDocs(query(collection(db, 'cohorts'), where('coHostIds', 'array-contains', session.uid)));
  const others = hosted.docs.map((item) => ({ id: item.id, ...item.data() })).filter((item) => item.id !== own.id);
  return [own, ...others];
}

export async function listCohortInvites(hostId) {
  if (!hostId) return [];
  const snapshot = await getDocs(query(collection(db, 'invites'), where('hostId', '==', hostId)));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => String(b.createdAt?.seconds || '').localeCompare(String(a.createdAt?.seconds || '')));
}

export async function listPendingInvitesForEmail(email) {
  const normalized = normalizeEmail(email);
  if (!normalized) return [];
  const snapshot = await getDocs(query(collection(db, 'invites'), where('email', '==', normalized)));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .filter((item) => item.status === 'pending')
    .sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
}

async function findUserByEmail(email) {
  const normalized = normalizeEmail(email);
  const snapshot = await getDocs(collection(db, 'users'));
  return (
    snapshot.docs
      .map((item) => ({ uid: item.id, ...item.data() }))
      .find((user) => normalizeEmail(user.email) === normalized) || null
  );
}

async function queueInviteEmail({ session, inviteId, email }) {
  await addDoc(collection(db, 'mail'), {
    to: [email.to],
    message: {
      subject: email.subject,
      text: email.text,
      html: email.html,
    },
    inviteId,
    createdBy: session.uid,
    createdAt: serverTimestamp(),
    status: 'queued',
  });
}

export async function inviteCohost({ session, cohort, email }) {
  if (!session?.uid) throw new Error('Sign in again to send this invitation.');
  if (!cohort?.id || cohort.hostId !== session.uid) throw new Error('Only the cohort host can invite a co-host.');

  const inviteeEmail = normalizeEmail(email);
  if (!isValidEmail(inviteeEmail)) throw new Error('Enter a valid email address.');
  if (inviteeEmail === normalizeEmail(session.email)) throw new Error('You are already the host of this cohort.');

  const existingUser = await findUserByEmail(inviteeEmail);
  if (existingUser?.uid && (cohort.coHostIds || []).includes(existingUser.uid)) {
    throw new Error('This person is already a co-host of this cohort.');
  }
  if ((cohort.pendingInviteEmails || []).includes(inviteeEmail)) {
    throw new Error('An invitation is already pending for this email.');
  }

  const mail = buildCohostInviteEmail({
    inviterName: session.displayName || 'A Praxis mentor',
    inviterEmail: session.email || '',
    inviteeEmail,
    cohortName: cohort.name || DEFAULT_COHORT_NAME,
  });

  const inviteRef = await addDoc(collection(db, 'invites'), {
    email: inviteeEmail,
    inviteeId: existingUser?.uid || '',
    inviteeName: existingUser?.displayName || '',
    hostId: session.uid,
    hostName: session.displayName || '',
    hostEmail: normalizeEmail(session.email),
    cohortId: cohort.id,
    cohortName: cohort.name || DEFAULT_COHORT_NAME,
    role: 'cohost',
    status: 'pending',
    mailSubject: mail.subject,
    mailText: mail.text,
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, 'cohorts', cohort.id), {
    pendingInviteEmails: arrayUnion(inviteeEmail),
    updatedAt: serverTimestamp(),
  });

  if (existingUser?.uid) {
    await addDoc(collection(db, 'notifications'), {
      userId: existingUser.uid,
      type: 'cohost_invite',
      title: 'Co-host invitation',
      body: `${session.displayName || session.email} invited you to co-host ${cohort.name || DEFAULT_COHORT_NAME}.`,
      inviteId: inviteRef.id,
      read: false,
      createdAt: serverTimestamp(),
    });
  }

  await queueInviteEmail({
    session,
    inviteId: inviteRef.id,
    email: { to: inviteeEmail, ...mail },
  });

  return {
    id: inviteRef.id,
    email: inviteeEmail,
    existingUser,
    mail,
  };
}

export async function listInviteCandidates(session, cohort) {
  const mentors = await listMentorUsers();
  const taken = new Set([
    normalizeEmail(session?.email),
    ...((cohort?.pendingInviteEmails || []).map(normalizeEmail)),
  ]);
  const coHostIds = new Set(cohort?.coHostIds || []);
  return mentors.filter((mentor) => mentor.uid !== session?.uid && !coHostIds.has(mentor.uid) && !taken.has(normalizeEmail(mentor.email)));
}

async function notifyHost(invite, session, status) {
  if (!invite?.hostId) return;
  const accepted = status === 'accepted';
  await addDoc(collection(db, 'notifications'), {
    userId: invite.hostId,
    type: accepted ? 'cohost_accepted' : 'cohost_declined',
    title: accepted ? 'Co-host invitation accepted' : 'Co-host invitation declined',
    body: `${session.displayName || session.email} ${accepted ? 'accepted' : 'declined'} the co-host invitation for ${invite.cohortName || DEFAULT_COHORT_NAME}.`,
    inviteId: invite.id,
    read: false,
    createdAt: serverTimestamp(),
  });
}

export async function respondToCohostInvite({ session, invite, accept }) {
  if (!session?.uid || !session?.email) throw new Error('Sign in again to respond to this invitation.');
  if (!invite?.id) throw new Error('This invitation could not be found.');
  if (normalizeEmail(invite.email) !== normalizeEmail(session.email)) {
    throw new Error('This invitation belongs to a different email address.');
  }
  if (invite.status !== 'pending') throw new Error('This invitation has already been answered.');

  const status = accept ? 'accepted' : 'declined';

  if (invite.cohortId) {
    await updateDoc(doc(db, 'cohorts', invite.cohortId), {
      pendingInviteEmails: arrayRemove(normalizeEmail(invite.email)),
      ...(accept ? { coHostIds: arrayUnion(session.uid) } : {}),
      updatedAt: serverTimestamp(),
    });
  }

  if (accept) {
    const nextHostIds = [...new Set([...(session.coHostHostIds || []), invite.hostId].filter(Boolean))];
    const nextCohortIds = [...new Set([...(session.coHostCohortIds || []), invite.cohortId].filter(Boolean))];
    await setDoc(
      doc(db, 'users', session.uid),
      {
        email: session.email,
        displayName: session.displayName || '',
        photoURL: session.photoURL || '',
        role: 'mentor',
        onboardingComplete: true,
        coHostHostIds: nextHostIds,
        coHostCohortIds: nextCohortIds,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    applySession({
      role: 'mentor',
      onboardingComplete: true,
      coHostHostIds: nextHostIds,
      coHostCohortIds: nextCohortIds,
    });
  }

  await updateDoc(doc(db, 'invites', invite.id), {
    status,
    respondedAt: serverTimestamp(),
    respondedBy: session.uid,
  });

  await notifyHost(invite, session, status);
  return status;
}

export async function loadCohostProfiles(cohort) {
  const ids = cohort?.coHostIds || [];
  const profiles = await Promise.all(
    ids.map(async (uid) => {
      const snapshot = await getDoc(doc(db, 'users', uid));
      return snapshot.exists() ? { uid, ...snapshot.data() } : { uid, displayName: 'Co-host', email: '' };
    })
  );
  return profiles;
}
