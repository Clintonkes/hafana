/** The mark: an H whose stems bend like grass, crossed by a route line that runs on to its next station. */
export function Mark({ className = 'h-10 w-[3.35rem]', line = '#A6D92F', ring = '#FFF8F5', fill = '#3A0D1D' }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M13 43V18C13 12 10 8 5 6M33 43V18C33 12 36 8 41 6M13 27H53" stroke={line} strokeWidth="7" />
      <circle cx="54" cy="27" r="6" fill={fill} stroke={ring} strokeWidth="4" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark />
      <span className="font-display text-[2.35rem] font-black uppercase leading-none tracking-[-0.005em]">Hafana</span>
    </span>
  );
}
