import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { uploadPraxisFile } from './files';

function asDate(value) {
  if (!value) return null;
  if (typeof value === 'string') return new Date(value);
  if (value.toDate) return value.toDate();
  return new Date(value);
}

export function formatDay(value) {
  const date = asDate(value);
  if (!date || Number.isNaN(date.getTime())) return 'No date';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function isOverdue(task) {
  const due = asDate(task?.dueAt);
  return Boolean(due && due.getTime() < Date.now());
}

export const REVIEW_OPTIONS = [
  {
    id: 'received',
    label: 'Submission received',
    status: 'received',
    message: 'Your submission has been received.',
  },
  {
    id: 'good',
    label: 'Good job, submission received',
    status: 'received',
    message: 'Good job, your submission has been received.',
  },
  {
    id: 'revision',
    label: 'Please revise and submit again',
    status: 'revision',
    message: 'Please revise this work and submit it again.',
  },
  {
    id: 'complete',
    label: 'Looks complete',
    status: 'complete',
    message: 'Your submission looks complete. Good work.',
  },
];

export function submissionStatus(submission) {
  if (!submission) return 'pending';
  return submission.status || 'submitted';
}

export function submissionStatusLabel(status) {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'received':
      return 'Received';
    case 'revision':
      return 'Needs revision';
    case 'complete':
      return 'Complete';
    case 'submitted':
    default:
      return 'Submitted';
  }
}

export function needsMentorReply(submission) {
  const status = submissionStatus(submission);
  return status === 'submitted';
}

export async function listInternUsers() {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs
    .map((item) => ({ uid: item.id, ...item.data() }))
    .filter((user) => user.role === 'intern')
    .sort((a, b) => (a.displayName || a.email || '').localeCompare(b.displayName || b.email || ''));
}

export async function listMentorUsers() {
  const snapshot = await getDocs(query(collection(db, 'users'), where('role', '==', 'mentor')));
  return snapshot.docs
    .map((item) => ({ uid: item.id, ...item.data() }))
    .sort((a, b) => (a.displayName || a.email || '').localeCompare(b.displayName || b.email || ''));
}

export async function getInternUser(uid) {
  if (!uid) return null;
  const snapshot = await getDoc(doc(db, 'users', uid));
  if (!snapshot.exists()) return null;
  return { uid: snapshot.id, ...snapshot.data() };
}

export function usersById(users) {
  return Object.fromEntries((users || []).map((user) => [user.uid, user]));
}

export async function createTask({ session, values, pdfFile }) {
  if (!session?.uid) throw new Error('Sign in again to publish this task.');
  if (!values.title?.trim()) throw new Error('Add a task title.');
  if (!pdfFile) throw new Error('Upload the task PDF.');
  if (!values.assignedInternIds?.length) throw new Error('Assign this task to at least one intern.');
  if (pdfFile.type && pdfFile.type !== 'application/pdf') throw new Error('Task attachment must be a PDF.');

  const pdf = await uploadPraxisFile(pdfFile, session.uid);
  const assignedInterns = values.assignedInterns || [];
  const taskRef = await addDoc(collection(db, 'tasks'), {
    title: values.title.trim(),
    description: values.description?.trim() || '',
    category: values.category || 'General',
    difficulty: values.difficulty || 'Intermediate',
    marks: Number(values.marks) || 100,
    startAt: values.startAt,
    dueAt: values.dueAt,
    pdf,
    assignedInternIds: values.assignedInternIds,
    assignedInterns,
    createdBy: session.uid,
    createdByEmail: session.email || '',
    createdByName: session.displayName || '',
    studioHostId: session.coHostHostIds?.[0] || session.uid,
    status: 'published',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await Promise.all(
    values.assignedInternIds.map((internId) =>
      addDoc(collection(db, 'notifications'), {
        userId: internId,
        type: 'task_assigned',
        title: 'New task assigned',
        body: `${values.title.trim()} is ready. Open the PDF brief and start the timeline.`,
        taskId: taskRef.id,
        read: false,
        createdAt: serverTimestamp(),
      })
    )
  );

  return taskRef.id;
}

export async function listAllTasks() {
  const snapshot = await getDocs(collection(db, 'tasks'));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => String(b.createdAt?.seconds || b.startAt || '').localeCompare(String(a.createdAt?.seconds || a.startAt || '')));
}

function studioMentorIds(mentorOrSession) {
  if (!mentorOrSession) return [];
  if (typeof mentorOrSession === 'string') return [mentorOrSession];
  return [...new Set([mentorOrSession.uid, ...(mentorOrSession.coHostHostIds || [])].filter(Boolean))];
}

export async function listMentorTasks(mentorOrSession) {
  const ids = studioMentorIds(mentorOrSession);
  if (!ids.length) return [];

  const snapshots = await Promise.all(
    ids.flatMap((id) => [
      getDocs(query(collection(db, 'tasks'), where('createdBy', '==', id))),
      getDocs(query(collection(db, 'tasks'), where('studioHostId', '==', id))),
    ])
  );
  const byId = new Map();
  snapshots.forEach((snapshot) => {
    snapshot.docs.forEach((item) => {
      byId.set(item.id, { id: item.id, ...item.data() });
    });
  });
  return [...byId.values()].sort((a, b) =>
    String(b.createdAt?.seconds || b.startAt || '').localeCompare(String(a.createdAt?.seconds || a.startAt || ''))
  );
}

export async function listInternTasks(internId) {
  const snapshot = await getDocs(query(collection(db, 'tasks'), where('assignedInternIds', 'array-contains', internId)));
  const tasks = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  const submissions = await listInternSubmissions(internId);
  const byTask = Object.fromEntries(submissions.map((item) => [item.taskId, item]));
  return tasks
    .map((task) => {
      const submission = byTask[task.id];
      return {
        ...task,
        internStatus: submissionStatus(submission),
        mentorMessage: submission?.mentorMessage || '',
        submissionId: submission?.id || '',
      };
    })
    .sort((a, b) => String(a.dueAt || '').localeCompare(String(b.dueAt || '')));
}

export async function getTask(taskId) {
  const snapshot = await getDoc(doc(db, 'tasks', taskId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function listInternSubmissions(internId) {
  const snapshot = await getDocs(query(collection(db, 'submissions'), where('internId', '==', internId)));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function listInternExtraWork(internId) {
  const submissions = await listInternSubmissions(internId);
  return submissions
    .filter((item) => item.kind === 'extra')
    .sort((a, b) => String(b.submittedAt || '').localeCompare(String(a.submittedAt || '')));
}

export function submissionsForMentor(submissions, mentorOrSession) {
  const ids = new Set(studioMentorIds(mentorOrSession));
  return (submissions || []).filter((item) => item.kind !== 'extra' || ids.has(item.mentorId));
}

export async function listMentorSubmissions() {
  const snapshot = await getDocs(collection(db, 'submissions'));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => String(b.submittedAt || '').localeCompare(String(a.submittedAt || '')));
}

export async function getSubmissionForTask(taskId, internId) {
  const submissions = await listInternSubmissions(internId);
  return submissions.find((item) => item.taskId === taskId) || null;
}

export async function getSubmission(submissionId) {
  const snapshot = await getDoc(doc(db, 'submissions', submissionId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function submitTask({ session, task, pdfFile, githubUrl, liveUrl, photoFiles, note }) {
  if (!session?.uid) throw new Error('Sign in again to submit this task.');
  if (!task?.id) throw new Error('This task could not be found.');
  if (!pdfFile && !githubUrl && !liveUrl && !photoFiles?.length) {
    throw new Error('Add a PDF, GitHub link, live link, or screenshot to submit.');
  }

  const pdf = pdfFile ? await uploadPraxisFile(pdfFile, session.uid) : null;
  const photos = [];
  for (const file of photoFiles || []) {
    photos.push(await uploadPraxisFile(file, session.uid));
  }

  const existing = await getSubmissionForTask(task.id, session.uid);
  const payload = {
    taskId: task.id,
    taskTitle: task.title,
    internId: session.uid,
    internEmail: session.email || '',
    internName: session.displayName || '',
    mentorId: task.createdBy,
    pdf,
    githubUrl: githubUrl?.trim() || '',
    liveUrl: liveUrl?.trim() || '',
    photos,
    note: note?.trim() || '',
    status: 'submitted',
    mentorMessage: '',
    mentorReplyId: '',
    reviewedAt: '',
    reviewedBy: '',
    reviewedByName: '',
    submittedAt: new Date().toISOString(),
  };

  let submissionId = existing?.id;
  if (existing) {
    await updateDoc(doc(db, 'submissions', existing.id), payload);
  } else {
    const created = await addDoc(collection(db, 'submissions'), payload);
    submissionId = created.id;
  }

  const notifyIds = [...new Set([task.createdBy, task.studioHostId].filter(Boolean))];
  await Promise.all(
    notifyIds.map((userId) =>
      addDoc(collection(db, 'notifications'), {
        userId,
        type: 'task_submitted',
        title: 'Task submitted',
        body: `${session.displayName || session.email} submitted ${task.title}.`,
        taskId: task.id,
        submissionId,
        read: false,
        createdAt: serverTimestamp(),
      })
    )
  );

  return submissionId;
}

export async function submitExtraWork({ session, mentorId, title, pdfFile, githubUrl, liveUrl, photoFiles, note }) {
  if (!session?.uid) throw new Error('Sign in again to submit this work.');
  if (!mentorId) throw new Error('Choose the mentor who should receive this.');
  if (!title?.trim()) throw new Error('Add a title for this extra work.');
  if (!pdfFile && !githubUrl && !liveUrl && !photoFiles?.length) {
    throw new Error('Add a PDF, GitHub link, live link, or screenshot to submit.');
  }
  if (pdfFile?.type && pdfFile.type !== 'application/pdf') throw new Error('The attachment must be a PDF.');

  const pdf = pdfFile ? await uploadPraxisFile(pdfFile, session.uid) : null;
  const photos = [];
  for (const file of photoFiles || []) {
    photos.push(await uploadPraxisFile(file, session.uid));
  }

  const created = await addDoc(collection(db, 'submissions'), {
    kind: 'extra',
    taskId: '',
    taskTitle: title.trim(),
    internId: session.uid,
    internEmail: session.email || '',
    internName: session.displayName || '',
    mentorId,
    pdf,
    githubUrl: githubUrl?.trim() || '',
    liveUrl: liveUrl?.trim() || '',
    photos,
    note: note?.trim() || '',
    status: 'submitted',
    mentorMessage: '',
    mentorReplyId: '',
    reviewedAt: '',
    reviewedBy: '',
    reviewedByName: '',
    submittedAt: new Date().toISOString(),
  });

  await updateDoc(created, { taskId: `extra:${created.id}` });

  await addDoc(collection(db, 'notifications'), {
    userId: mentorId,
    type: 'extra_submitted',
    title: 'Extra work submitted',
    body: `${session.displayName || session.email} submitted extra work: ${title.trim()}.`,
    taskId: `extra:${created.id}`,
    submissionId: created.id,
    read: false,
    createdAt: serverTimestamp(),
  });

  return created.id;
}

export async function replyToSubmission({ session, submission, optionId }) {
  if (!session?.uid) throw new Error('Sign in again to send this update.');
  if (!submission?.id || !submission.internId) throw new Error('This submission could not be found.');
  const option = REVIEW_OPTIONS.find((item) => item.id === optionId);
  if (!option) throw new Error('Choose a message before sending.');

  await updateDoc(doc(db, 'submissions', submission.id), {
    status: option.status,
    mentorMessage: option.message,
    mentorReplyId: option.id,
    reviewedAt: new Date().toISOString(),
    reviewedBy: session.uid,
    reviewedByName: session.displayName || session.email || 'Mentor',
  });

  await addDoc(collection(db, 'notifications'), {
    userId: submission.internId,
    type: 'submission_reply',
    title: option.label,
    body: `${option.message} Task: ${submission.taskTitle || 'Your task'}.`,
    taskId: submission.taskId || '',
    submissionId: submission.id,
    read: false,
    createdAt: serverTimestamp(),
  });

  return {
    ...submission,
    status: option.status,
    mentorMessage: option.message,
    mentorReplyId: option.id,
  };
}

export async function listNotifications(userId) {
  const snapshot = await getDocs(query(collection(db, 'notifications'), where('userId', '==', userId)));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}

export async function markNotificationRead(notificationId) {
  await updateDoc(doc(db, 'notifications', notificationId), { read: true });
}

export async function markNotificationsRead(notificationIds) {
  await Promise.all((notificationIds || []).map((id) => markNotificationRead(id)));
}
