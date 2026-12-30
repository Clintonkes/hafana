import { Check } from 'lucide-react';
import { zones } from '@/data/content';

const byId = Object.fromEntries(zones.map((z) => [z.id, z]));

/**
 * A 25 by 125 foot city lot drawn from curb to alley. Upright on phones,
 * lying on its side from 768px. Each planted part is a toggle button.
 */
export default function LotPlan({ selected, onSelect, label }) {
  const zone = (id, cls, narrow = false) => {
    const on = selected.includes(id);
    return (
      <button
        type="button"
        aria-pressed={on}
        aria-label={byId[id].name}
        onClick={() => onSelect(id)}
        className={`relative flex min-h-[46px] items-center justify-center gap-2 font-display text-[1.25rem] font-bold uppercase leading-none text-oxblood transition-[box-shadow] hover:shadow-[inset_0_0_0_4px_#3A0D1D] focus-visible:z-10 focus-visible:outline-offset-[-7px] ${cls} ${on ? 'z-[1] shadow-[inset_0_0_0_6px_#3A0D1D]' : ''}`}
      >
        <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${on ? 'bg-oxblood text-chalk' : 'bg-chalk'} ${narrow ? 'md:[writing-mode:vertical-rl] md:px-1.5 md:py-3' : ''}`}>
          {on && <Check className="h-4 w-4" aria-hidden="true" />}
          {byId[id].short}
        </span>
      </button>
    );
  };
  const paved = 'grid place-items-center bg-[#D9C4C0] py-2 text-center text-[0.88rem] font-semibold leading-tight md:px-1.5 md:[writing-mode:vertical-rl]';
  return (
    <div role="group" aria-label={label} className="flex flex-col overflow-hidden rounded-[2rem] border-4 border-oxblood bg-chalk md:h-[330px] md:flex-row">
      <div className={`${paved} !bg-oxblood !text-chalk md:w-10`}>Street</div>
      {zone('parkway', 'turf-x h-16 md:h-auto md:w-[9%]', true)}
      <div className={`${paved} md:w-9`}>Sidewalk</div>
      {zone('front', 'turf h-24 md:h-auto md:w-[16%]')}
      {zone('beds', 'h-14 bg-[radial-gradient(circle,#A6D92F_0_5px,transparent_6px)] bg-[length:18px_18px] bg-moss md:h-auto md:w-[8%]', true)}
      <div className="flex h-40 md:h-auto md:flex-1 md:flex-col">
        <div className="roof grid flex-1 place-items-center font-display text-[1.6rem] font-bold uppercase text-rose">House</div>
        {zone('gangway', 'w-1/2 bg-[repeating-linear-gradient(0deg,#D9C4C0_0_22px,#C9AFAB_22px_24px)] md:h-[27%] md:w-auto md:bg-[repeating-linear-gradient(90deg,#D9C4C0_0_30px,#C9AFAB_30px_32px)]')}
      </div>
      {zone('back', 'turf h-36 md:h-auto md:w-[21%]')}
      <div className="roof grid h-14 place-items-center font-display text-lg font-bold uppercase text-rose md:h-auto md:w-[9%]">Garage</div>
      {zone('alley', 'turf-x h-14 md:h-auto md:w-[6.5%]', true)}
    </div>
  );
}
