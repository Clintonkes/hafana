import { useRef, useState } from 'react';
import { Loader2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { Field } from '@/components/ui';
import { site } from '@/config/site';
import { fieldAria } from '@/lib/fieldAria';
import { submitForm } from '@/lib/submitForm';
import { isEmail, isPhone, required } from '@/lib/validate';

/** Schematic of the blocks around the office. Not to scale. */
function AreaMap() {
  const streets = [['W Argyle St', 70], ['W Ainslie St', 170], ['W Lawrence Ave', 270], ['W Wilson Ave', 430]];
  return (
    <svg viewBox="0 0 900 500" role="img" aria-label="Simple street map: the office is on North Sheridan Road between Lawrence and Ainslie, east of the Red Line and west of the lake" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="900" height="500" fill="#EFC8C3" />
      <path d="M655 0C625 120 690 230 660 330S710 440 690 500H900V0Z" fill="#521A2D" />
      <path d="M575 0H655C625 120 690 230 660 330S710 440 690 500H600C610 380 580 220 575 0Z" fill="#A6D92F" />
      <g stroke="#FFF8F5" strokeLinecap="round">
        {streets.map(([n, y]) => <path key={n} d={`M0 ${y}H588`} strokeWidth="13" />)}
        <path d="M60 0L130 500M250 0V500" strokeWidth="13" /><path d="M500 0V500" strokeWidth="24" />
      </g>
      <path d="M390 0V500" stroke="#3A0D1D" strokeWidth="9" />
      {[70, 270, 430].map((y) => <circle key={y} cx="390" cy={y} r="11" fill="#FFF8F5" stroke="#3A0D1D" strokeWidth="6" />)}
      <g fill="#3A0D1D" fontFamily="Albert Sans, sans-serif" fontSize="15.5" fontWeight="600">
        {streets.map(([n, y]) => <text key={n} x="264" y={y - 14}>{n}</text>)}
        <text transform="translate(228 300) rotate(90)">N Broadway</text>
        <text transform="translate(405 300) rotate(90)">Red Line</text>
        <text transform="translate(522 300) rotate(90)">N Sheridan Rd</text>
        <text transform="translate(612 180) rotate(84)">Lincoln Park</text>
        <text x="715" y="230" fill="#E8BFC1">Lake Michigan</text>
      </g>
      <g><circle cx="500" cy="228" r="25" fill="#3A0D1D" /><circle cx="500" cy="228" r="11" fill="#A6D92F" /></g>
    </svg>
  );
}

const tile = 'flex items-center gap-4 rounded-full px-6 py-4 transition-colors';

export default function Contact() {
  const empty = { from: '', reach: '', note: '' };
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!required(v.from)) er.from = 'Enter your name.';
    if (!isEmail(v.reach) && !isPhone(v.reach)) er.reach = 'Enter a 10-digit phone number or an email address.';
    if (v.note.trim().length < site.formSettings.minMessageLength) er.note = 'Write a sentence or two so we know how to help.';
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { formRef.current.elements[first].focus(); return; }
    setStatus('sending');
    try {
      await submitForm('contact', v);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <Seo title="Contact" description={`Call, text or email Hafana LLC at ${site.phoneDisplay}. The office is at 4838 N Sheridan Rd, Chicago, IL 60640.`} />
      <header className="wrap pt-10 lg:pt-14">
        <h1 className="text-title">Call us. It is usually quickest.</h1>
        <div className="mt-3 [container-type:inline-size]"><a href={site.phoneHref} className="inline-block whitespace-nowrap font-display text-[16.2cqw] font-black leading-[0.9] hover:text-moss">{site.phoneDisplay}</a></div>
      </header>
      <section aria-label="Ways to reach us" className="wrap mt-10 grid gap-3 xl:grid-cols-3">
        <a href={site.smsHref} className={`${tile} bg-grass hover:bg-grass-deep`}><MessageSquare aria-hidden="true" /><span className="font-bold">Send a text</span></a>
        <a href={site.emailHref} className={`${tile} bg-chalk hover:bg-grass`}><Mail aria-hidden="true" className="shrink-0" /><span className="break-all font-bold">{site.email}</span></a>
        <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={`${tile} bg-chalk hover:bg-grass`}><MapPin aria-hidden="true" className="shrink-0" /><span className="font-bold leading-snug">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}<span className="sr-only"> (opens a map in a new tab)</span></span></a>
      </section>
      <div className="mt-14 grid xl:grid-cols-[1.2fr_1fr]">
        <figure className="relative h-[340px] sm:h-[440px] xl:h-auto xl:min-h-[640px]">
          <div className="absolute inset-0"><AreaMap /></div>
          <figcaption className="absolute right-5 top-5 rounded-full bg-chalk px-5 py-2.5 text-[0.95rem] font-semibold">Sketch map, not to scale</figcaption>
        </figure>
        <section aria-labelledby="note-title" className="on-chalk px-5 py-14 sm:px-8 xl:px-12">
          {status === 'sent' ? (
            <div role="status" className="flex h-full flex-col justify-center">
              <h2 id="note-title" className="text-headline">Thanks, {v.from.trim().split(' ')[0]}</h2>
              <p className="mt-5 max-w-md text-[1.12rem]">Your note is done. We will answer at <strong className="break-all">{v.reach.trim()}</strong>. If it is urgent, please call.</p>
              <button type="button" className="btn-line mt-7 self-start" onClick={() => { setV(empty); setStatus('idle'); }}>Write another</button>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={submit}>
              <h2 id="note-title" className="text-title">Leave a note</h2>
              <p className="mt-3 text-muted">For quick questions. Want a price? The <Link to="/quote" className="link">quote form</Link> asks the right things.</p>
              <div className="mt-7 grid gap-6">
                <Field id="from" label="Your name" error={errors.from}><input className="input" autoComplete="name" value={v.from} onChange={set('from')} {...fieldAria('from', errors.from)} /></Field>
                <Field id="reach" label="Phone or email" error={errors.reach}><input className="input" value={v.reach} onChange={set('reach')} {...fieldAria('reach', errors.reach)} /></Field>
                <Field id="note" label="Your note" error={errors.note}><textarea rows={4} className="input" value={v.note} onChange={set('note')} {...fieldAria('note', errors.note)} /></Field>
                {status === 'failed' && <p role="alert" className="error">That did not go through. Please try again or call us.</p>}
                <button type="submit" disabled={status === 'sending'} className="btn-ox justify-self-start">{status === 'sending' ? <><Loader2 className="animate-spin" aria-hidden="true" /> Sending</> : 'Send note'}</button>
              </div>
            </form>
          )}
        </section>
      </div>
      <section aria-labelledby="hours-title" className="on-dark py-14">
        <div className="wrap grid items-center gap-8 xl:grid-cols-[auto_1fr] xl:gap-16">
          <h2 id="hours-title" className="flex items-center gap-4 text-title"><Phone aria-hidden="true" className="h-8 w-8 text-grass" /> Phone hours</h2>
          <dl className="grid gap-6 sm:grid-cols-3">{site.hours.map((h) => <div key={h.label} className="border-t-[6px] border-grass pt-4"><dt className="text-rose">{h.label}</dt><dd className="mt-1 font-display text-[1.9rem] font-bold leading-none">{h.value}</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
