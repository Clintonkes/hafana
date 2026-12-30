import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';

/** A brick wall with one brick missing. */
export default function NotFound() {
  const bricks = [];
  for (let r = 0; r < 5; r++) for (let c = -1; c < 9; c++) if (!(r === 2 && c === 5)) bricks.push([c * 130 + (r % 2 ? 65 : 0), r * 54]);
  return (
    <section>
      <Seo title="Page not found" description="This page does not exist on the Hafana LLC site." noindex />
      <div className="wrap py-16 lg:py-24">
        <p className="text-muted">Error 404</p>
        <h1 className="mt-3 text-poster">There is a brick missing here</h1>
        <p className="mt-4 max-w-lg text-[1.12rem] text-muted">The page you asked for does not exist or has moved. These ones are still standing.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link to="/" className="btn-brick">Home</Link><Link to="/services" className="btn-line">Services</Link><Link to="/contact" className="btn-line">Contact</Link></div>
      </div>
      <svg viewBox="0 0 1040 270" className="block h-[270px] w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect width="1040" height="270" fill="#CFC8C0" /><rect x="650" y="108" width="126" height="50" fill="#1C2022" />
        <g stroke="#7E9A63" strokeWidth="5" strokeLinecap="round" fill="none"><path d="M690 156Q690 138 680 124M706 156Q706 134 708 116M720 156Q720 138 734 126" /></g>
        <g fill="#B0361F">{bricks.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="126" height="50" />)}</g>
      </svg>
    </section>
  );
}
