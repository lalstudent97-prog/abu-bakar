import {GraduationCap} from 'lucide-react';
import {useState} from 'react';
import {INSTITUTE_LOGO_URL} from '../data/subjects';

interface InstituteLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

export function InstituteLogo({size = 'md', className = ''}: InstituteLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} ${className} flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-violet-700 text-white shadow-sm`}
        aria-label="LAL Computer Institute logo"
      >
        <GraduationCap className={size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'} />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${className} shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-0.5 shadow-xs`}
    >
      <img
        src={INSTITUTE_LOGO_URL}
        alt="LAL Computer Institute Nawabshah Logo"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
