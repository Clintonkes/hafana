import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';

/** Long grass has grown over the end of the track. */
const blades = Array.from({ length: 70 }, (_, i) => {
  const x = 8 + i * 14.2;
  const h = 60 + ((i * 47) % 90);
  const lean = ((i * 29) % 36) - 18;
  return `M${x} 240Q${x} ${240 - h / 2} ${x + lean} ${240 - h}`;
});

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[86vh] flex-col justify-between overflow-hidden pt-14">
      <Seo title="Page not found" description="This page does not exist on the Hafana LLC site." noindex />
      <div className="wrap">
        <p className="text-[1.15rem] text-rose">Error 404</p>
        <h1 className="mt-3 text-poster">End of the line</h1>
        <p className="mt-5 max-w-lg text-[1.15rem] text-rose">There is no page at this address, only long grass. Try one of these stops.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link to="/" className="btn-grass">Home</Link><Link to="/services" className="btn-line">Services</Link><Link to="/contact" className="btn-line">Contact</Link></div>
      </div>
      <svg viewBox="0 0 1000 240" className="mt-10 block w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 170H640" stroke="#A6D92F" strokeWidth="16" /><circle cx="650" cy="170" r="22" fill="#3A0D1D" stroke="#FFF8F5" strokeWidth="13" />
        <g fill="none" strokeWidth="7" strokeLinecap="round">{blades.map((d, i) => <path key={i} d={d} stroke={i % 3 ? '#A6D92F' : '#5E7F2E'} />)}</g>
      </svg>
    </section>
  );
}
