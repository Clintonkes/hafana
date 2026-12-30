import { Link } from 'react-router-dom';
import { MONTHS } from '@/data/services';

/** Runs of line across the year, one row per service. */
export function SeasonLine({ season }) {
  return (
    <div aria-hidden="true" className="relative h-6">
      <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-oxblood/15" />
      {season.map(([a, b]) => (
        <span key={a} className="absolute inset-y-0 flex items-center justify-between" style={{ left: `${(a / 12) * 100}%`, width: `${((b - a) / 12) * 100}%` }}>
          <span className="absolute inset-x-1.5 h-1.5 sm:inset-x-2 sm:h-2.5 bg-grass" />
          <span className="station relative !h-3.5 !w-3.5 !border-[3px] sm:!h-5 sm:!w-5 sm:!border-[5px]" />
          <span className="station relative !h-3.5 !w-3.5 !border-[3px] sm:!h-5 sm:!w-5 sm:!border-[5px]" />
        </span>
      ))}
    </div>
  );
}

export function MonthRow() {
  return (
    <div aria-hidden="true" className="grid grid-cols-12 text-[0.8rem] font-bold sm:text-[0.95rem]">
      {MONTHS.map((m) => <span key={m}><span className="sm:hidden">{m[0]}</span><span className="hidden sm:inline">{m}</span></span>)}
    </div>
  );
}

export default function Timetable({ services }) {
  return (
    <div>
      <div className="grid xl:grid-cols-[16rem_1fr] xl:gap-8"><span className="hidden xl:block" /><MonthRow /></div>
      <ul className="mt-2">
        {services.map((s) => (
          <li key={s.slug} className="grid gap-2 border-t-2 border-oxblood/15 py-4 xl:grid-cols-[16rem_1fr] xl:items-center xl:gap-8">
            <Link to={`/services/${s.slug}`} className="font-display text-[1.55rem] font-bold uppercase leading-none hover:text-moss hover:underline hover:decoration-grass hover:decoration-4 hover:underline-offset-4">{s.name}</Link>
            <div><SeasonLine season={s.season} /><p className="mt-1.5 text-[0.95rem] text-muted">{s.seasonNote}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
