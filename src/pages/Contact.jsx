import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Field } from '@/components/ui';
import { site } from '@/config/site';
import { photos } from '@/data/photos';
import { fieldAria } from '@/lib/fieldAria';
import { submitForm } from '@/lib/submitForm';
import { isEmail, isPhone, required } from '@/lib/validate';

/** Schematic of the blocks around the office. Not to scale. */
function AreaMap() {
  const streets = [['W Argyle St', 70], ['W Ainslie St', 170], ['W Lawrence Ave', 270], ['W Wilson Ave', 430]];
  return (
    <svg viewBox="0 0 900 500" role="img" aria-label="Simple street map: the office is on North Sheridan Road between Lawrence and Ainslie, east of the Red Line and west of the lake" className="h-full w-full" preserveAspectRatio="xMinYMid slice">
      <rect width="900" height="500" fill="#D5D8D3" />
      <path d="M655 0C625 120 690 230 660 330S710 440 690 500H900V0Z" fill="#2F4A55" />
      <path d="M575 0H655C625 120 690 230 660 330S710 440 690 500H600C610 380 580 220 575 0Z" fill="#9DAE94" />
      <g stroke="#FFFFFF" strokeLinecap="round">
        {streets.map(([n, y]) => <path key={n} d={`M0 ${y}H588`} strokeWidth="13" />)}
        <path d="M60 0L130 500M250 0V500" strokeWidth="13" /><path d="M500 0V500" strokeWidth="24" />
      </g>
      <path d="M390 0V500" stroke="#1C2022" strokeWidth="9" />
      {[70, 270, 430].map((y) => <circle key={y} cx="390" cy={y} r="11" fill="#FFFFFF" stroke="#1C2022" strokeWidth="6" />)}
      <g fill="#1C2022" fontFamily="Red Hat Text, sans-serif" fontSize="15.5" fontWeight="600">
        {streets.map(([n, y]) => <text key={n} x="264" y={y - 14}>{n}</text>)}
        <text transform="translate(228 300) rotate(90)">N Broadway</text>
        <text transform="translate(405 300) rotate(90)">Red Line</text>
        <text transform="translate(522 300) rotate(90)">N Sheridan Rd</text>
        <text transform="translate(612 180) rotate(84)">Lincoln Park</text>
        <text x="715" y="230" fill="#C3CBCC">Lake Michigan</text>
      </g>
      <g transform="translate(478 206)"><rect width="44" height="44" fill="#B0361F" /><g transform="translate(10 10) scale(.545)" fill="#fff"><path d="M0 0H13V44H0ZM31 0H44V44H31ZM13 18H31V26H13Z" /></g></g>
    </svg>
  );
}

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
      <div className="lg:grid lg:grid-cols-2">
        <section aria-labelledby="contact-title" className="on-dark px-5 py-14 sm:px-8 lg:px-14 lg:py-20 2xl:pl-[max(3.5rem,calc((100vw-84rem)/2+3rem))]">
          <h1 id="contact-title" className="text-poster">Talk to us</h1>
          <dl className="mt-10">
            {[['Call', <a key="c" href={site.phoneHref} className="font-display text-headline hover:underline hover:decoration-1 hover:underline-offset-8">{site.phoneDisplay}</a>],
              ['Text', <a key="t" href={site.smsHref} className="link">Send a text message</a>],
              ['Email', <a key="e" href={site.emailHref} className="link break-all">{site.email}</a>],
              ['Visit', <a key="v" href={site.mapsUrl} target="_blank" rel="noreferrer" className="link">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}<span className="sr-only"> (opens a map in a new tab)</span></a>],
            ].map(([k, v2]) => <div key={k} className="grid gap-1 border-t border-white/25 py-5 sm:grid-cols-[6rem_1fr] sm:items-baseline"><dt className="text-ash">{k}</dt><dd>{v2}</dd></div>)}
            <div className="grid gap-1 border-y border-white/25 py-5 sm:grid-cols-[6rem_1fr]"><dt className="text-ash">Hours</dt><dd><ul className="grid max-w-sm gap-1.5">{site.hours.map((h) => <li key={h.label} className="flex justify-between gap-6"><span>{h.label}</span><span>{h.value}</span></li>)}</ul></dd></div>
          </dl>
        </section>
        <div className="relative h-72 lg:h-auto"><Img {...photos.stoneSteps} priority sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" /></div>
      </div>
      <div className="relative">
        <figure className="relative h-[320px] sm:h-[420px] lg:h-[760px]"><AreaMap /><figcaption className="absolute bottom-0 left-0 bg-paper px-4 py-2 text-[0.95rem]">Sketch map, not to scale</figcaption></figure>
        <div className="lg:pointer-events-none lg:absolute lg:inset-0"><div className="wrap flex h-full items-center justify-end !px-0 lg:!px-12">
        <section aria-labelledby="note-title" className="w-full bg-paper px-5 py-12 sm:px-8 lg:pointer-events-auto lg:max-w-[460px] lg:p-10">
          {status === 'sent' ? (
            <div role="status" className="flex h-full flex-col justify-center">
              <h2 id="note-title" className="text-title">Thanks, {v.from.trim().split(' ')[0]}</h2>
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
                <button type="submit" disabled={status === 'sending'} className="btn-brick justify-self-start">{status === 'sending' ? <><Loader2 className="animate-spin" aria-hidden="true" /> Sending</> : 'Send note'}</button>
              </div>
            </form>
          )}
        </section>
        </div></div>
      </div>
    </>
  );
}
