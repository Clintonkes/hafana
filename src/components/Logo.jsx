/** The mark: an H laid in five courses of brick. */
export function Mark({ className = 'h-9 w-9 text-brick' }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M0 0H13V8H0ZM31 0H44V8H31Z"/><path d="M0 9H6V17H0ZM7 9H13V17H7ZM31 9H37V17H31ZM38 9H44V17H38Z"/><path d="M0 18H21.5V26H0ZM22.5 18H44V26H22.5Z"/><path d="M0 27H6V35H0ZM7 27H13V35H7ZM31 27H37V35H31ZM38 27H44V35H38Z"/><path d="M0 36H13V44H0ZM31 36H44V44H31Z"/>
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className={`h-9 w-9 ${light ? 'text-paper' : 'text-brick'}`} />
      <span className="font-display text-[1.9rem] leading-none tracking-[0.02em]">Hafana</span>
    </span>
  );
}
