import { initialsFromSession } from '../lib/auth';

export default function PersonAvatar({ name, email, photoURL, size = 'w-12 h-12', textClass = 'font-label text-label-md' }) {
  return (
    <span className={`${size} rounded-full overflow-hidden bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 ${textClass}`}>
      {photoURL ? (
        <img src={photoURL} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
      ) : (
        initialsFromSession({ displayName: name, email })
      )}
    </span>
  );
}
