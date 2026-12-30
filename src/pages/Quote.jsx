import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import Seo from '@/components/Seo';
import LotPlan from '@/components/LotPlan';
import { ErrorText, Field } from '@/components/ui';
import { site } from '@/config/site';
import { zones } from '@/data/content';
import { serviceBySlug, services } from '@/data/services';
import { fieldAria } from '@/lib/fieldAria';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';

const STEPS = ['The lot', 'The grass', 'The work', 'You', 'Check'];
const OPTIONS = {
  property: ['House', 'Two- to six-flat', 'Townhouse or row house', 'Condo or larger building'],
  height: ['Short and tidy', 'Ankle high', 'Shin high or more', 'Mostly bare soil'],
  light: ['Sunny most of the day', 'Half and half', 'Mostly shade'],
  access: ['Through the gangway', 'From the alley', 'Front yard only', 'Through the building'],
  issues: ['Bare patches', 'Weeds', 'Dog spots', 'Standing water', 'Road salt damage', 'Overgrown edges'],
  rhythm: ['Just once', 'Every week', 'Every two weeks', 'Not sure yet'],
  start: ['As soon as you can', 'Within a month', 'Next season', 'Only comparing for now'],
};
const zoneName = Object.fromEntries(zones.map((z) => [z.id, z.name]));

/** A radio or checkbox group in a fieldset, styled as pills. */
function Picks({ name, legend, options, value, onChange, error, multi = false, cols = 'sm:grid-cols-2' }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="label">{legend}</legend>
      <div className={`grid gap-2.5 ${cols}`}>
        {options.map((o) => {
          const [val, text] = Array.isArray(o) ? o : [o, o];
          const checked = multi ? value.includes(val) : value === val;
          return (
            <label key={val} className="pick">
              <input
                type={multi ? 'checkbox' : 'radio'}
                name={name}
                value={val}
                checked={checked}
                onChange={() => onChange(multi ? (checked ? value.filter((x) => x !== val) : [...value, val]) : val)}
              />
              <span aria-hidden="true" className="dot" /> {text}
            </label>
          );
        })}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  );
}

function validate(step, v) {
  const e = {};
  if (step === 0) {
    if (!v.zones.length) e.zones = 'Tap at least one part of the lot.';
    if (!v.property) e.property = 'Choose the kind of property.';
  }
  if (step === 1) {
    if (!v.height) e.height = 'Choose the closest match.';
    if (!v.light) e.light = 'Choose how much sun it gets.';
    if (!v.access) e.access = 'Choose how we would get in.';
  }
  if (step === 2) {
    if (!v.services.length) e.services = 'Choose at least one job.';
    if (!v.rhythm) e.rhythm = 'Choose how often. “Not sure yet” is fine.';
    if (!v.start) e.start = 'Choose a rough start.';
  }
  if (step === 3) {
    if (!required(v.name)) e.name = 'Enter your name.';
    if (!isPhone(v.phone)) e.phone = 'Enter a 10-digit phone number.';
    if (!isEmail(v.email)) e.email = 'Enter an email address, like name@example.com.';
    if (!required(v.street)) e.street = 'Enter the street address of the yard.';
    if (!/^\d{5}$/.test(v.zip)) e.zip = 'Enter a 5-digit ZIP code.';
  }
  return e;
}

const summaryRows = (v) => [
  ['Lot', [v.property, v.zones.map((z) => zoneName[z]).join(', ')], 0],
  ['Grass', [v.height, v.light, v.access, v.issues.join(', ')], 1],
  ['Work', [v.services.map((s) => serviceBySlug[s].name).join(', '), v.rhythm, v.start], 2],
  ['You', [v.name, [v.street, v.zip].filter(Boolean).join(', '), v.phone, v.email], 3],
].map(([a, b, c]) => [a, b.filter(Boolean), c]);

export default function Quote() {
  const [params] = useSearchParams();
  const pre = params.get('service');
  const preset = pre && Object.hasOwn(serviceBySlug, pre) ? pre : null;
  const [v, setV] = useState({
    zones: preset ? zones.filter((z) => z.service === preset).map((z) => z.id) : [],
    property: '', height: '', light: '', access: '', issues: [],
    services: preset ? [preset] : [], rhythm: '', start: '',
    name: '', phone: '', email: '', street: '', zip: '', notes: '',
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const headRef = useRef(null);
  const formRef = useRef(null);
  const moved = useRef(false);

  const set = (k, val) => { setV((o) => ({ ...o, [k]: val })); setErrors((o) => ({ ...o, [k]: undefined })); };
  const go = (n) => { moved.current = true; setErrors({}); setStep(n); };

  // Move focus to the new step's heading, but not on first load.
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step, status === 'sent']); // eslint-disable-line react-hooks/exhaustive-deps

  // After a failed check, take the visitor to the first problem.
  useEffect(() => {
    if (!Object.values(errors).some(Boolean) || !formRef.current?.dataset.check) return;
    delete formRef.current.dataset.check;
    const bad = formRef.current.querySelector('[aria-invalid="true"], fieldset[aria-describedby] input, [data-invalid] button');
    bad?.focus();
  }, [errors]);

  const submit = async (e) => {
    e.preventDefault();
    if (step < 4) {
      const er = validate(step, v);
      if (Object.keys(er).length) { formRef.current.dataset.check = '1'; setErrors(er); return; }
      go(step + 1);
      return;
    }
    setStatus('sending');
    try {
      const r = await submitForm('quote', v);
      setReference(r.reference);
      moved.current = true;
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const seo = <Seo title="Get a quote" description="Plan your yard in five short steps: tap the parts of your lot, describe the grass, choose the work and ask Hafana LLC for a price." />;
  const text = (k, label, extra = {}, cls = '') => (
    <Field id={k} label={label} error={errors[k]} className={cls}>
      <input className="input" value={v[k]} onChange={(e) => set(k, extra.format ? extra.format(e.target.value) : e.target.value)} type={extra.type || 'text'} inputMode={extra.inputMode} autoComplete={extra.autoComplete} {...fieldAria(k, errors[k])} />
    </Field>
  );

  if (status === 'sent') {
    return (
      <section className="min-h-[80vh] bg-grass py-16">
        {seo}
        <div className="wrap">
          <h1 ref={headRef} tabIndex={-1} className="text-poster outline-none">Your plan is ready, {v.name.trim().split(' ')[0]}</h1>
          <p className="mt-6 max-w-xl text-[1.2rem]">Reference <strong>{reference}</strong>. The next step is a look at the yard, and we will use {v.phone} to arrange it.</p>
          <dl className="mt-10 grid gap-6 rounded-[2.5rem] bg-chalk p-7 sm:grid-cols-2 sm:p-10">
            {summaryRows(v).map(([h, lines]) => <div key={h}><dt className="font-display text-2xl font-bold uppercase leading-none">{h}</dt><dd className="mt-2 break-words text-muted">{lines.map((l) => <span key={l} className="block">{l}</span>)}</dd></div>)}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/" className="btn-ox">Back to home</Link><Link to="/blog" className="btn-line">Read field notes</Link></div>
        </div>
      </section>
    );
  }

  return (
    <div className="wrap py-10 lg:py-14">
      {seo}
      <h1 className="text-headline">Plan your yard</h1>
      {/* Progress: a five-stop line */}
      <div role="progressbar" aria-label="Quote progress" aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 5: ${STEPS[step]}`} className="relative mt-8">
        <div className="absolute inset-x-[10%] top-[10px] h-2.5 rounded-full bg-blush"><div className="h-full rounded-full bg-grass transition-[width] duration-500" style={{ width: `${step * 25}%` }} /></div>
        <ol aria-hidden="true" className="relative grid grid-cols-5 text-center">
          {STEPS.map((s, i) => (
            <li key={s} className={`text-[0.88rem] font-bold sm:text-[1rem] ${i <= step ? '' : 'text-muted'}`}>
              <span className={`mx-auto mb-2 block h-[30px] w-[30px] rounded-full border-[7px] ${i < step ? 'border-oxblood bg-grass' : i === step ? 'border-oxblood bg-chalk' : 'border-[#C99A9B] bg-petal'}`} />
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid items-start gap-8 2xl:grid-cols-[1fr_320px]">
        <form ref={formRef} noValidate onSubmit={submit} className="min-w-0">
          <h2 ref={headRef} tabIndex={-1} className="text-title outline-none">
            {['Which parts of the lot need us?', 'What is the grass like today?', 'What would you like done?', 'Where is it, and who are you?', 'Does this look right?'][step]}
          </h2>
          <div key={step} className="mt-7 grid animate-fade gap-8">
            {step === 0 && (
              <>
                <div data-invalid={errors.zones ? '' : undefined}>
                  <LotPlan selected={v.zones} onSelect={(id) => set('zones', v.zones.includes(id) ? v.zones.filter((x) => x !== id) : [...v.zones, id])} label="Parts of the lot. Choose all that apply." />
                  <ErrorText id="zones-error">{errors.zones}</ErrorText>
                </div>
                <Picks name="property" legend="What kind of property is it?" options={OPTIONS.property} value={v.property} onChange={(x) => set('property', x)} error={errors.property} />
              </>
            )}
            {step === 1 && (
              <>
                <Picks name="height" legend="How long is it?" options={OPTIONS.height} value={v.height} onChange={(x) => set('height', x)} error={errors.height} />
                <Picks name="light" legend="How much sun does it get?" options={OPTIONS.light} value={v.light} onChange={(x) => set('light', x)} error={errors.light} cols="md:grid-cols-3" />
                <Picks name="access" legend="How would we get a mower in?" options={OPTIONS.access} value={v.access} onChange={(x) => set('access', x)} error={errors.access} />
                <Picks multi name="issues" legend="Anything bothering you? (optional)" options={OPTIONS.issues} value={v.issues} onChange={(x) => set('issues', x)} cols="sm:grid-cols-2 xl:grid-cols-3" />
              </>
            )}
            {step === 2 && (
              <>
                <Picks multi name="services" legend="Choose all that apply" options={services.map((s) => [s.slug, s.name])} value={v.services} onChange={(x) => set('services', x)} error={errors.services} cols="sm:grid-cols-2 xl:grid-cols-3" />
                <Picks name="rhythm" legend="How often?" options={OPTIONS.rhythm} value={v.rhythm} onChange={(x) => set('rhythm', x)} error={errors.rhythm} />
                <Picks name="start" legend="When would you like to start?" options={OPTIONS.start} value={v.start} onChange={(x) => set('start', x)} error={errors.start} />
              </>
            )}
            {step === 3 && (
              <div className="grid gap-6 sm:grid-cols-6">
                {text('name', 'Your name', { autoComplete: 'name' }, 'sm:col-span-6')}
                {text('phone', 'Phone', { type: 'tel', autoComplete: 'tel', format: formatPhone }, 'sm:col-span-3')}
                {text('email', 'Email', { type: 'email', autoComplete: 'email' }, 'sm:col-span-3')}
                {text('street', 'Street address of the yard', { autoComplete: 'street-address' }, 'sm:col-span-4')}
                {text('zip', 'ZIP code', { inputMode: 'numeric', autoComplete: 'postal-code', format: (x) => x.replace(/\D/g, '').slice(0, 5) }, 'sm:col-span-2')}
                <Field id="notes" label="Gate codes, pets or anything else (optional)" className="sm:col-span-6"><textarea id="notes" name="notes" rows={3} className="input" value={v.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
              </div>
            )}
            {step === 4 && (
              <dl className="on-chalk grid rounded-[2rem] px-6 sm:px-9">
                {summaryRows(v).map(([h, lines, i]) => (
                  <div key={h} className="grid grid-cols-[1fr_auto] gap-x-4 border-b-2 border-oxblood/15 py-6 last:border-0 sm:grid-cols-[8rem_1fr_auto]">
                    <dt className="font-display text-[1.7rem] font-bold uppercase leading-none">{h}</dt>
                    <dd className="order-3 col-span-2 mt-2 min-w-0 break-words sm:order-none sm:col-span-1 sm:mt-0">{lines.map((l) => <span key={l} className="block">{l}</span>)}{i === 3 && v.notes.trim() && <span className="block text-muted">{v.notes}</span>}</dd>
                    <dd><button type="button" onClick={() => go(i)} className="link min-h-[32px]" aria-label={`Change ${h}`}>Change</button></dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {status === 'failed' && <p role="alert" className="error">That did not go through. Please try again or call {site.phoneDisplay}.</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            {step > 0 && <button type="button" onClick={() => go(step - 1)} disabled={status === 'sending'} className="btn-line"><ArrowLeft aria-hidden="true" /> Back</button>}
            <button type="submit" disabled={status === 'sending'} className="btn-grass">
              {status === 'sending' ? <><Loader2 className="animate-spin" aria-hidden="true" /> Sending</> : step === 4 ? 'Send my plan' : <>Next: {STEPS[step + 1]} <ArrowRight aria-hidden="true" /></>}
            </button>
          </div>
        </form>

        {step < 4 && (
          <aside aria-label="Your plan so far" className="on-dark rounded-[2.5rem] p-7 2xl:sticky 2xl:top-10">
            <h2 className="text-[1.9rem]">Your plan so far</h2>
            <ol className="relative mt-6 grid gap-6 sm:grid-cols-2 2xl:grid-cols-1">
              <span aria-hidden="true" className="absolute bottom-6 left-[7px] top-2 hidden w-2 rounded-full bg-grass 2xl:block" />
              {summaryRows(v).map(([h, lines]) => (
                <li key={h} className="relative min-w-0 pl-10">
                  <span aria-hidden="true" className={`absolute left-0 top-0 h-[22px] w-[22px] rounded-full border-[5px] border-chalk ${lines.length ? 'bg-grass' : 'bg-oxblood'}`} />
                  <h3 className="text-[1.3rem]">{h}</h3>
                  <div className="mt-1 break-words text-[0.98rem] text-rose">{lines.length ? lines.map((l) => <p key={l}>{l}</p>) : <p>Nothing yet</p>}</div>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>
    </div>
  );
}
