const days = [['Perennial ryegrass', 5, 10], ['Tall and fine fescue', 7, 14], ['Kentucky bluegrass', 14, 30]];

/** Germination windows for common lawn grasses, drawn on a 30-day scale. */
export default function SproutChart() {
  return (
    <figure className="mt-8 bg-limestone p-6 sm:p-8">
      <figcaption className="font-display text-2xl">Typical days until you see green</figcaption>
      <dl className="mt-6 grid gap-5">
        {days.map(([name, a, b]) => (
          <div key={name}>
            <div className="flex justify-between gap-4 font-semibold"><dt>{name}</dt><dd>{a} to {b} days</dd></div>
            <div aria-hidden="true" className="relative mt-2 h-3 bg-paper">
              <span className="absolute inset-y-0 bg-brick" style={{ left: `${(a / 30) * 100}%`, right: `${100 - (b / 30) * 100}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </figure>
  );
}
