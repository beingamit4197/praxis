import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const CHUNK_SIZE = 700000;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      resolve(result.includes(',') ? result.split(',')[1] : result);
    };
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadPraxisFile(file, ownerId) {
  if (!file) throw new Error('Choose a file to upload.');
  if (!ownerId) throw new Error('Sign in again to upload files.');
  if (file.size > MAX_FILE_BYTES) throw new Error('Each file must be 10 MB or smaller.');

  const base64 = await readFileAsBase64(file);
  const chunks = [];
  for (let index = 0; index < base64.length; index += CHUNK_SIZE) {
    chunks.push(base64.slice(index, index + CHUNK_SIZE));
  }

  const fileRef = doc(collection(db, 'files'));
  await setDoc(fileRef, {
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
    chunkCount: chunks.length,
    ownerId,
    createdAt: new Date().toISOString(),
  });

  await Promise.all(
    chunks.map((data, index) =>
      setDoc(doc(db, 'files', fileRef.id, 'chunks', String(index).padStart(4, '0')), { data })
    )
  );

  return {
    id: fileRef.id,
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
  };
}

export async function getPraxisFileBlob(fileId) {
  if (!fileId) return null;
  const metaSnap = await getDoc(doc(db, 'files', fileId));
  if (!metaSnap.exists()) return null;
  const meta = metaSnap.data();
  const chunkSnap = await getDocs(collection(db, 'files', fileId, 'chunks'));
  const chunks = chunkSnap.docs
    .map((item) => ({ id: item.id, data: item.data().data || '' }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const base64 = chunks.map((item) => item.data).join('');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: meta.type || 'application/octet-stream' });
}

export async function getPraxisFileUrl(fileId) {
  const blob = await getPraxisFileBlob(fileId);
  return blob ? URL.createObjectURL(blob) : '';
}

export function formatFileSize(size) {
  if (!size) return '0 KB';
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
